app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.ReqWiseSampaleSendDetailsReport = function() {
        $scope.gridReqWiseSendSampleDetailsOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "Launching/DateWiseLauncingProductDetails",
            data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, Department: $scope.SelectedDepartment }
        }).then(function(response) {
                if (response.data.length > 0) {
                    $scope.gridReqWiseSendSampleDetailsOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
            function() {
                toastr.warning("Error Occurred!");
            });
    };

    var columnReqWiseSendSampleDetailsList = [
        { name: 'LaunchingID', displayName: "Launching ID ", width: "105", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "100" },
        { name: 'PresentationMonth', displayName: "Presentation Month", width: "150" },
        { name: 'PresenationYear', displayName: "Presentation Year", width: "140" },
        { name: 'CircularDate', displayName: "Circular Date", cellFilter: 'FullDateTime', width: "120" },
        { name: 'LaunchingDate', displayName: "Launching Date", cellFilter: 'FullDateTime', width: "125" },
        { name: 'Remarks', displayName: "Remarks", width: "250" },
        { name: 'CompanyName', displayName: "Company", width: "150" },
        { name: 'CompUnitName', displayName: "Comp Unit  ", width: "150" }

    ];

    $scope.gridReqWiseSendSampleDetailsOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnReqWiseSendSampleDetailsList,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Date_Wise_Launching_Product_Details.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Date Wise Launching Product Details Report", style: 'headerStyle' },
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

    $scope.Reset = function() {
        $scope.gridReqWiseSendSampleDetailsOptions.data = [];
        $scope.frmRptReqWiseSendSample.ProjectInfo = undefined;
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    };
});