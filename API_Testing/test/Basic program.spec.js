import { test, expect } from "@playwright/test"

test("GET Users - Complete Response Validation", async ({ request }) => {

    //Get Respnse
    const response = await request.get(
        "https://reqres.in/api/users?page=2",

        {
            headers: {
                "Accept": "application/json",
                "x-api-key": "free_user_3DzSLfCJDjQBnmCwQpEIh1Pisbf"
            }

        }
    )
    expect(response.status()).toBe(200);

    // =====================================================
    // 3. Parse Response Body
    // =====================================================

    const body = await response.json();
    console.log(body);

})


