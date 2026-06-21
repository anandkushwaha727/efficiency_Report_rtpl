sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/matrix/app/efficiencyreport/test/integration/pages/ZCDS_PP_9003_I04_NList",
	"com/matrix/app/efficiencyreport/test/integration/pages/ZCDS_PP_9003_I04_NObjectPage"
], function (JourneyRunner, ZCDS_PP_9003_I04_NList, ZCDS_PP_9003_I04_NObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/matrix/app/efficiencyreport') + '/test/flp.html#app-preview',
        pages: {
			onTheZCDS_PP_9003_I04_NList: ZCDS_PP_9003_I04_NList,
			onTheZCDS_PP_9003_I04_NObjectPage: ZCDS_PP_9003_I04_NObjectPage
        },
        async: true
    });

    return runner;
});

