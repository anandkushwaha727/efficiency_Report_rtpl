sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();
            Then.onTheZCDS_PP_9003_I04_NList.iSeeThisPage();
        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZCDS_PP_9003_I04_NList.onFilterBar().iExecuteSearch();
            
            Then.onTheZCDS_PP_9003_I04_NList.onTable().iCheckRows();

            When.onTheZCDS_PP_9003_I04_NList.onTable().iPressRow(0);
            Then.onTheZCDS_PP_9003_I04_NObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});