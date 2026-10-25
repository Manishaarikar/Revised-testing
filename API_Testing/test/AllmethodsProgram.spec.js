import { test, expect } from "@playwright/test"
test.describe.serial("allmethod", () => {

    let UserID;
    const BaseURL = "https://reqres.in/api/users";


    const headers = {
        "Accept": "application/json",
        "x-api-key": "free_user_3DzSLfCJDjQBnmCwQpEIh1Pisbf"
    };

    //read the user 
    test("get the Api", async ({ request }) => {
        const start_time = Date.now() // it is user to get the current timestamp in milisecond - give the information abot the response time.

        const respnse = await request.get(`${BaseURL}?page=2`,
            {
                headers

            }

        )
        //Get the body contents
        const body = await respnse.json();
        console.log(body);

        //get the status code
        const status = await respnse.status();
        console.log("the status code is as :" + status)


        //verify the response time
        const respnse_time = Date.now() - start_time
        console.log("the response timein milimseconds is as : " + respnse_time + "ms");

        //validate the response time
        // expect(respnse_time).toBeLessThan(2000);



        //verify the status code
        expect(status).toBe(200);

    })
        //======================post user 
        test("post - craete user", async ({ request }) => {
            // Request payload
            const payload = {
                name: "Rahul",
                job: "QA Engineer"
            };
       const postResponse = await request.post(request.post(`${BaseURL}`,
                {
                    headers,
                    data: payload

                }
            ))
            const Postouput = await postResponse.json();
            console.log(Postouput)

            //getting the status code
            const poststatus_Code_status = await postResponse.status();
            console.log(poststatus_Code_status)

            //verify the status code
            expect(poststatus_Code_status).toBe(201);

        })
    })

