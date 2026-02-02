app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.GetPriceApprovalReport = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PriceApproval/GetPriceApprovalReport"
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridEmpProjectMapOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    $scope.GetPriceApprovalReport();

    var searchColumnList = [
        { name: 'PriceApprovalID', displayName: "Price Approval ID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 90 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 180 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 150 },
        { name: 'ApprovedPrice', displayName: "Approved Price", width: 150 },
        { name: 'Status', displayName: "Status", width: 90 },
        { name: 'Department', displayName: "Department", width: 80 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false },
        { name: 'CompanyName', displayName: "Company", width: 150 },
        { name: 'CompUnitName', displayName: "Unit", width: 120 }
    ];

    $scope.gridEmpProjectMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: searchColumnList,
        enableHorizontalScrollbar: true,
        enableVerticalScrollbar: true,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Price_Approval_Report.csv',
        exporterPdfDefaultStyle: { fontSize: 9, overflow: 'wordbreak' },
        exporterPdfTableStyle: { margin: [0, 0, 0, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Price Name Approval Report", style: 'headerStyle' },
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

        exporterPdfOrientation: 'landscape',
        exporterPdfPageSize: 'a4',
        exporterPdfMaxGridWidth: 680,
        exporterCsvLinkElement: angular.element(document.querySelectorAll(".custom-csv-link-location"))
    };
});