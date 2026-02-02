app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(134);
    //$scope.GetProjectForReport = function () {
    //    $http({
    //        method: "GET",
    //        url: MyApp.rootPath + "ItemAnalysis/GetProjectForReport"
    //    }).then(function (response) {
    //        if (response.data !== "") {
    //            $scope.Employees = response.data;
    //        } else {
    //            toastr.warning("No Data Found!");
    //        }
    //    }, function () {
    //        toastr.warning("Error Occurred!");
    //    });
    //};
    //$scope.GetProjectinfo = function () {
    //    $scope.GenericStrength = $scope.frmRptItemAnalysisStADLRM.ProjectInfo.GenericStrength;
    //    $scope.TherapeuticName = $scope.frmRptItemAnalysisStADLRM.ProjectInfo.TherapeuticName;
    //    $scope.DosageName = $scope.frmRptItemAnalysisStADLRM.ProjectInfo.DosageName;
    //    $scope.CompanyName = $scope.frmRptItemAnalysisStADLRM.ProjectInfo.CompanyName;
    //    $scope.CompUnitName = $scope.frmRptItemAnalysisStADLRM.ProjectInfo.CompUnitName;
    //};

    //$scope.GetProjectForReport();
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ItemAnalysis/GetProjectForReport"
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridAllProjectOptions.data = response.data;
                $('#AllProjectModal').modal('show');
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250 },
        { name: 'CompanyName', displayName: "Company", width: 100 },
        { name: 'CompUnitName', displayName: "Company Unit", width: 100 }

    ];

    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $scope.CompanyName = row.entity.CompanyName;
        $scope.CompUnitName = row.entity.CompUnitName;
        $('#AllProjectModal').modal('hide');
    };

    $scope.ItemAnalysisStADLRMForReport = function () {
        $scope.gridItemAnalysisOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "ItemAnalysis/ItemAnalysisStADLRMForReport",
            data: { projNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridItemAnalysisOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnItemAnalysisList = [
        //{ name: 'BatchTestReqMstID', displayName: "BatchTestReqMstID ", visible: false },

        //{ name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'QAControlNo', displayName: "QA Control No", width: "120" },
        { name: 'ItemTypeName', displayName: "Type", width: "120" },
        { name: 'ItemName', displayName: "Item Name", width: "180" },
        // { name: 'TestReqType', displayName: "Test Requst Type", width: "180" },
        //{ name: 'TestReqNo', displayName: "Test Requst No", width: "120" },
        //{ name: 'TestReqDate', cellFilter: "FullDateTime", displayName: "Test Requst Date", width: "120" },
        { name: 'AnalysisDuration', displayName: "Analysis Duration ", width: "120" },
        { name: 'QAShareDate', displayName: "Result Share By ADL-RM", cellFilter: 'FullDateTime', width: "225" },
        { name: 'QAResult', displayName: "QA Feedback", width: "120" },
        { name: 'ResultShareDate', displayName: "Result Share with TSD", cellFilter: 'FullDateTime', width: "120" },
        { name: 'CheckedStatus', displayName: "Result Checked By QA", width: "120" },
        { name: 'ApprovalStatus', displayName: "Result Approved By QA", width: "120" },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'CompanyName', displayName: "Company", width: "250" },
        { name: 'CompUnitName', displayName: "Comp Unit  ", width: "250" }

        //{ name: 'BatchSize', displayName: "Batch Size", width: "120" },
        //{ name: 'SampleDetails', displayName: "Sample Details", width: "225" },
        //{ name: 'SampleQty', displayName: "Sample Qty ", width: "120" },
        //{ name: 'UnitMeasure', displayName: "Unit Measure ", width: "120" },
        //{ name: 'Remarks', displayName: "Remarks ", width: "225" }
    ];

    $scope.gridItemAnalysisOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnItemAnalysisList,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Item_Analysis_Status_By_ADL_RM.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Item Analysis Status By ADL-RM", style: 'headerStyle' },
        exporterPdfFooter: function (currentPage, pageCount) {
            return { text: currentPage.toString() + ' of ' + pageCount.toString(), style: 'footerStyle' };
        },
        exporterPdfCustomFormatter: function (docDefinition) {
            docDefinition.styles.headerStyle = { fontSize: 22, bold: true, alignment: 'center' };
            docDefinition.styles.footerStyle = { fontSize: 10, bold: true };
            return docDefinition;
        },
        exporterFieldCallback: function (grid, row, col, input) {
            if (col.cellFilter) { // check if any filter is applied on the column
                var filters = col.cellFilter.split('|'); // get all the filters applied
                angular.forEach(filters,
                    function (filter) {
                        var filterName = filter.split(':')[0]; // fetch filter name
                        var filterParams = filter.split(':').splice(1); //fetch all the filter parameters
                        filterParams.unshift(input); // insert the input element to the filter parameters list
                        var filterFn = $filter(filterName); // filter function
                        // call the filter, with multiple filter parameters.
                        //'Apply' will call the function and pass the array elements as individual parameters to that function.
                        input = filterFn.apply(this, filterParams);
                    });
                return input;
            }
            else
                return input;
        },

        exporterPdfOrientation: 'portrait',
        exporterPdfPageSize: 'A4',
        exporterPdfMaxGridWidth: 470,
        exporterCsvLinkElement: angular.element(document.querySelectorAll(".custom-csv-link-location"))
    };

    $scope.Reset = function () {
        $scope.gridItemAnalysisOptions.data = [];
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    }
});