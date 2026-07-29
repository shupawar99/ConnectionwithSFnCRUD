const cds = require('@sap/cds');

(async function () {
    sfapi = await cds.connect.to("ECEmploymentInformation");
})();


class CatalogService extends cds.ApplicationService {
    init() {
        this.on('READ', 'EmpJob', async (req) => {

            // Fetch from SuccessFactors
            const sfEmployees = await sfapi.run(req.query);


            // Fetch from local DB with same filters
            let dbQuery = SELECT.from(this.entities.EmpJobDB);


            if (req.query.SELECT.where) {
                dbQuery.where(req.query.SELECT.where);
            }


            const dbEmployees = await cds.tx(req)
                .run(dbQuery);


            // DB employees have priority
            const employeeMap = new Map(
                sfEmployees.map(emp => [
                    emp.userId,
                    emp
                ])
            );


            dbEmployees.forEach(emp => {
                employeeMap.set(emp.userId, emp);
            });


            return Array.from(employeeMap.values());

        });


        this.before('CREATE', 'EmpJob', async (req) => {

            const { EmpJobDB } = this.entities;

            const { userId } = req.data;


            // Check if employee exists
            const existingEmployee = await cds.tx(req).run(
                SELECT.one
                    .from(EmpJobDB)
                    .where({ userId })
            );


            if (existingEmployee) {

                // Update existing employee
                await cds.tx(req).run(
                    UPDATE(EmpJobDB)
                        .set(req.data)
                        .where({ userId })
                );


                return req.data;

            } else {

                // Create new employee if not found
                await cds.tx(req).run(
                    INSERT.into(EmpJobDB)
                        .entries(req.data)
                );


                return req.data;
            }

        });

        return super.init();
    }
}
module.exports = { CatalogService }