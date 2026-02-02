app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.ProductSummaryDateWise = function () {

        $scope.gridProductSummaryDateWiseOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "PMDRpt/ProductSummaryDateWise",
            data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate,Department: $scope.SelectedDepartment }
        }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridProductSummaryDateWiseOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
            function () {
                toastr.warning("Error Occurred!");
            });
    };

    var columnProposalSummaryList = [
        { name: 'PMD', displayName: "Raise By ", width: "150" },
        { name: 'TSD', displayName: "TSD", width: "150" },
        { name: 'FRD', displayName: "FRD", width: "150" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "150" },
        { name: 'ProductNatureName', displayName: "Product Nature", width: "150" },
        { name: 'PackSizeName', displayName: "Pack Size", width: "150" },
        { name: 'PackagingName', displayName: "Packaging", width: "200" },      
        { name: 'CoOrdinatorApproval', displayName: "Co-Ordinator Approval", cellFilter: 'FullDateTime', width: "150" },
        { name: 'ProposalUnitSelection', displayName: "Unit Selection", width: "150", cellFilter: 'FullDateTime', },
        { name: 'UnitName', displayName: "Unit Name", width: "150" },
        { name: 'QAStabilityDate', displayName: "MFR QA Approval", cellFilter: 'FullDateTime', width: "120" },
        { name: 'TFRApproval', displayName: "TFR Approval", cellFilter: 'FullDateTime', width: "125" },
        { name: 'MFRMrktApproval', displayName: "Marketting Approval", cellFilter: 'FullDateTime',width: "150" },
        { name: 'ProposalFinalApproval', displayName: "Proposal Final Approval", cellFilter: 'FullDateTime', width: "150" },
        { name: 'ProductBrief', displayName: "Product Brief Start", cellFilter: 'FullDateTime', width: "150" },
        { name: 'BriefDept', displayName: "Product Brief Approved Dept", width: "150" },
        { name: 'GanttChart', displayName: "Gantt Chart Start", cellFilter: 'FullDateTime', width: "125" },
        { name: 'GanttDept', displayName: "Gantt Chart Approved Dept", width: "150" },
        { name: 'APIRequisition', displayName: "Requisition API", cellFilter: 'FullDateTime', width: "150" },
        { name: 'TSDSampleSend', displayName: "TSD Sample Send", cellFilter: 'FullDateTime', width: "150" },
        { name: 'StabilityStart', displayName: "Stability Start  ", cellFilter: 'FullDateTime', width: "150" },
        { name: 'StabilityEnd', displayName: "Stability End", cellFilter: 'FullDateTime', width: "125" },
        { name: 'AnnexureApproval', displayName: "Annexure Approval", cellFilter: 'FullDateTime', width: "150" },
        { name: 'RecipeApproval', displayName: "Recipe Approval", cellFilter: 'FullDateTime', width: "150" },
        { name: 'PriceApproval', displayName: "Price Approval  ", cellFilter: 'FullDateTime', width: "150" },
        { name: 'LaunchingStatus', displayName: "Project Status",  width: "150" },
        { name: 'LaunchingStatusDate', displayName: " Date  ", cellFilter: 'FullDateTime', width: "150" },
    ];

    $scope.gridProductSummaryDateWiseOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnProposalSummaryList,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Date_Wise_Proposal_Summary_Report.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Date Wise Proposal Summary Report", style: 'headerStyle' },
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
        $scope.gridProductSummaryDateWiseOptions.data = [];
        $scope.FromDate = "";
        $scope.ToDate = "";
    };
});