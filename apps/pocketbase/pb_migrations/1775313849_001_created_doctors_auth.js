/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
    let collection = new Collection({
        type: "auth",
        name: "doctors",
        listRule: "verificationStatus = \"Verified\"",
        viewRule: "verificationStatus = \"Verified\" || id = @request.auth.id",
        createRule: "",
        updateRule: "id = @request.auth.id",
        deleteRule: "id = @request.auth.id",
        fields: [
        {
                "hidden": false,
                "id": "text5747473699",
                "name": "fullName",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "email6891720606",
                "name": "email",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "email",
                "exceptDomains": [],
                "onlyDomains": []
        },
        {
                "hidden": false,
                "id": "text5912301498",
                "name": "phoneNumber",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "date7685922451",
                "name": "dateOfBirth",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "date",
                "max": "",
                "min": ""
        },
        {
                "hidden": false,
                "id": "select5124452305",
                "name": "gender",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "select",
                "maxSelect": 1,
                "values": [
                        "Male",
                        "Female",
                        "Other"
                ]
        },
        {
                "hidden": false,
                "id": "file1255921999",
                "name": "profilePicture",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "file",
                "maxSelect": 1,
                "maxSize": 20971520,
                "mimeTypes": [
                        "image/jpeg",
                        "image/png",
                        "image/gif",
                        "image/webp"
                ],
                "thumbs": []
        },
        {
                "hidden": false,
                "id": "text5971639358",
                "name": "medicalLicenseNumber",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "text6544732206",
                "name": "licenseIssuingCountry",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "date8019322204",
                "name": "licenseExpiryDate",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "date",
                "max": "",
                "min": ""
        },
        {
                "hidden": false,
                "id": "text6638764082",
                "name": "medicalSchool",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "number9674964376",
                "name": "graduationYear",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "number",
                "max": null,
                "min": null,
                "onlyInt": false
        },
        {
                "hidden": false,
                "id": "select8659808891",
                "name": "specialization",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "select",
                "maxSelect": 1,
                "values": [
                        "Emergency Medicine",
                        "General Practitioner",
                        "Pediatrics",
                        "Obstetrics",
                        "Trauma Surgery",
                        "Cardiology",
                        "Neurology",
                        "Other"
                ]
        },
        {
                "hidden": false,
                "id": "number9365769045",
                "name": "yearsOfExperience",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "number",
                "max": null,
                "min": null,
                "onlyInt": false
        },
        {
                "hidden": false,
                "id": "text1377216765",
                "name": "boardCertifications",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "text8002673965",
                "name": "hospitalName",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "text9889685469",
                "name": "hospitalAddress",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "text7015940020",
                "name": "hospitalPhone",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "file3814709159",
                "name": "professionalLicenseDoc",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "file",
                "maxSelect": 1,
                "maxSize": 20971520,
                "mimeTypes": [
                        "application/pdf"
                ],
                "thumbs": []
        },
        {
                "hidden": false,
                "id": "file1222889617",
                "name": "proofOfSpecialization",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "file",
                "maxSelect": 1,
                "maxSize": 20971520,
                "mimeTypes": [
                        "application/pdf"
                ],
                "thumbs": []
        },
        {
                "hidden": false,
                "id": "bool9413277603",
                "name": "availableForChat",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "bool"
        },
        {
                "hidden": false,
                "id": "bool7446764157",
                "name": "availableForVoiceCalls",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "bool"
        },
        {
                "hidden": false,
                "id": "bool3311082771",
                "name": "availableForVideoCalls",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "bool"
        },
        {
                "hidden": false,
                "id": "number6098911331",
                "name": "consultationFee",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "number",
                "max": null,
                "min": null,
                "onlyInt": false
        },
        {
                "hidden": false,
                "id": "text1329405794",
                "name": "preferredHoursStart",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "text4234391054",
                "name": "preferredHoursEnd",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "text1271134184",
                "name": "languagesSpoken",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "text",
                "autogeneratePattern": "",
                "max": 0,
                "min": 0,
                "pattern": ""
        },
        {
                "hidden": false,
                "id": "bool3942822534",
                "name": "ndprCompliance",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "bool"
        },
        {
                "hidden": false,
                "id": "bool8132229722",
                "name": "medicalEthicsAgreement",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "bool"
        },
        {
                "hidden": false,
                "id": "bool2739955963",
                "name": "termsAccepted",
                "presentable": false,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "bool"
        },
        {
                "hidden": false,
                "id": "autodate7766781895",
                "name": "registrationDate",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "autodate",
                "onCreate": true,
                "onUpdate": false
        },
        {
                "hidden": false,
                "id": "select9889999007",
                "name": "verificationStatus",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "select",
                "maxSelect": 1,
                "values": [
                        "Pending",
                        "Verified",
                        "Rejected"
                ]
        },
        {
                "hidden": false,
                "id": "number9250343257",
                "name": "rating",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "number",
                "max": null,
                "min": null,
                "onlyInt": false
        },
        {
                "hidden": false,
                "id": "number7396932739",
                "name": "totalConsultations",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "number",
                "max": null,
                "min": null,
                "onlyInt": false
        }
],
    })

    try {
        app.save(collection)
    } catch (e) {
        if (e.message.includes("Collection name must be unique")) {
            console.log("Collection already exists, skipping")
            return
        }
        throw e
    }
}, (app) => {
    try {
        let collection = app.findCollectionByNameOrId("doctors")
        app.delete(collection)
    } catch (e) {
        if (e.message.includes("no rows in result set")) {
            console.log("Collection not found, skipping revert");
            return;
        }
        throw e;
    }
})