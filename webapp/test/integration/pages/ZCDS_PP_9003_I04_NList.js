sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.matrix.app.efficiencyreport',
            componentId: 'ZCDS_PP_9003_I04_NList',
            contextPath: '/ZCDS_PP_9003_I04_N'
        },
        CustomPageDefinitions
    );
});