/// <reference types="cypress"/>

    describe('Create Users', ()=>{

        //variaveis globais
        const header = {
                'x-api-key': 'reqres-free-v1'
            }

        const CreateUserAdress = "https://reqres.in/api/users"

        it('Create user with success', ()=>{

            const bodyCreateUser = {
                "name": "FirstUser",
                "job": "ProductOwner"
            }

            cy.request({
                method: 'POST',
                url: CreateUserAdress,
                failOnStatusCode: false,
                body: bodyCreateUser,
                headers: header
            }).as('CreateUserSuccessResult')

            //validations
            cy.get('@CreateUserSuccessResult')
                .then((responseUserSuccess) =>{

                    expect(responseUserSuccess.body).not.empty
                    expect(responseUserSuccess.status).equal(201)
                    expect(responseUserSuccess.body.name).not.empty
                    expect(responseUserSuccess.body.name).equal("FirstUser")
                    expect(responseUserSuccess.body.job).not.empty
                    expect(responseUserSuccess.body.job).equal("ProductOwner")
                    expect(responseUserSuccess.body.id).not.empty
                    expect(responseUserSuccess.body.createdAt).not.empty

                })
        })

        it('Create user without name', ()=>{

            const bodyUserWithoutName = {
                "name": "",
                "job": "ProductOwner"
            }

            cy.request({
                method: 'POST',
                url: CreateUserAdress,
                failOnStatusCode: false,
                body: bodyUserWithoutName,
                header: header 
            }).as('WithoutNameResponse')

            //validations
            cy.get('@WithoutNameResponse')
                .then((responseWithoutName) =>{

                    expect(responseWithoutName.status).equal(400)
                })
        })

        it('Create user without job',  ()=>{

            const bodyUserWithoutJob = {
                "name": "FirstUser",
                "job": ""
            }

            cy.request({
                method: 'POST',
                url: CreateUserAdress,
                failOnStatusCode: false,
                body: bodyUserWithoutJob,
                header: header 
            }).as('WithoutJobResponse')

            //validations
            cy.get('@WithoutJobResponse')
                .then((responseWithoutJob) =>{

                    expect(responseWithoutJob.status).equal(400)
                })
        })

        it('Create user without informations', ()=>{

            const bodyUserWithoutInfo = {
                "name": "",
                "job": ""
            }

            cy.request({
                method: 'POST',
                url: CreateUserAdress,
                failOnStatusCode: false,
                body: bodyUserWithoutInfo,
                header: header
            }).as('WithoutInfoResponse')

            //validations
            cy.get('@WithoutInfoResponse')
                .then((responseWithoutInfo) =>{
                    
                    expect(responseWithoutInfo.status).equal(400)
                })
        }) 

        it('Create user with simbols in name', ()=>{

            const bodyUsernameWithSimbols = {
                "name": "Fi$r!U$3r",
                "job": "ProductOwner"
            }

            cy.request({
                method: 'POST',
                url: CreateUserAdress,
                failOnStatusCode: false,
                body: bodyUsernameWithSimbols,
                header: header
            }).as('UsernameWithSimbols')

            //validations
            cy.get('@UsernameWithSimbols')
                .then((responseUsernameSimbols) =>{

                    expect(responseUsernameSimbols.status).equal(400)
                })
        })

        it('Create user with simbols in job', ()=>{

            const bodyUserJobWithSimbols = {
                "name": "Fisrt User",
                "job": "Pr0d¨ct0wn$r"
            }

            cy.request({
                method: 'POST',
                url: CreateUserAdress,
                failOnStatusCode: false,
                body: bodyUserJobWithSimbols,
                header: header
            }).as('UserJobWithSimbols')

            //validations
            cy.get('@UserJobWithSimbols')
                .then((responseUserJobSimbols) =>{

                    expect(responseUserJobSimbols.status).equal(400)
                })
        })
    })