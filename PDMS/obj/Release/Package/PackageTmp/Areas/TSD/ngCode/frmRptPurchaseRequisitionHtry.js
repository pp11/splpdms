app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(134);
    $scope.GetProjectForReport = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/GetProjectForReport"
        }).then(function (response) {
            if (response.data !== "") {
                $scope.Employees = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    $scope.GetProjectinfo = function () {
        $scope.GenericStrength = $scope.frmRptPurchaseRequisitionHtry.ProjectInfo.GenericStrength;
        $scope.TherapeuticName = $scope.frmRptPurchaseRequisitionHtry.ProjectInfo.TherapeuticName;
        $scope.DosageName = $scope.frmRptPurchaseRequisitionHtry.ProjectInfo.DosageName;
        $scope.CompanyName = $scope.frmRptPurchaseRequisitionHtry.ProjectInfo.CompanyName;
        $scope.CompUnitName = $scope.frmRptPurchaseRequisitionHtry.ProjectInfo.CompUnitName;
    };

    $scope.GetProjectForReport();

    $scope.PurchaseRequisitionHtryForReport = function () {
        $scope.gridPurchaseRequisitionHtryOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/PurchaseRequisitionHtryForReport",
            data: { projNo: $scope.frmRptPurchaseRequisitionHtry.ProjectInfo.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridPurchaseRequisitionHtryOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnPurchaseRequisitionHtryList = [
        //{ name: 'BatchTestReqMstID', displayName: "BatchTestReqMstID ", visible: false },

        //{ name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "120" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: 'FullDateTime', width: "225" },
        { name: 'ItemTypeName', displayName: "Type", width: "120" },
        { name: 'ItemName', displayName: "Item Name", width: "180" },
        // { name: 'TestReqType', displayName: "Test Requst Type", width: "180" },
        //{ name: 'TestReqNo', displayName: "Test Requst No", width: "120" },
        //{ name: 'TestReqDate', cellFilter: "FullDateTime", displayName: "Test Requst Date", width: "120" },
        { name: 'FinalizeStatus', displayName: "Finalize Status", width: "120" },

        { name: 'QAResult', displayName: "QA Feedback", width: "120" },
        //{ name: 'ResultShareDate', displayName: "Result Share with TSD", cellFilter: 'FullDateTime', width: "120" },
        { name: 'QuotationStatus', displayName: "Quotation Status", width: "120" },
        { name: 'CSStatus', displayName: "CS Status", width: "120" },
        { name: 'PriceApprovalStatus', displayName: "Price Approval Status", width: "120" },
        { name: 'POStatus', displayName: "PO Status", width: "120" },
        { name: 'Department', displayName: "Department", width: "100" },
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

    $scope.gridPurchaseRequisitionHtryOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnPurchaseRequisitionHtryList,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Purchase_Requisition_History.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Purchase Requisition History Report", style: 'headerStyle' },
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
        $scope.gridPurchaseRequisitionHtryOptions.data = [];
        $scope.frmRptPurchaseRequisitionHtry.ProjectInfo = undefined;
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    }
});