app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(134);

    $http({
        method: "GET",
        url: MyApp.rootPath + "Launching/PendingProLaunchForReport"
    }).then(function (response) {
        if (response.data.length > 0) {
            $scope.gridPendingProLaunchOptions.data = response.data;
        } else {
            toastr.warning("No Data Found!");
        }
    }, function () {
        toastr.warning("Error Occurred!");
    });

    var columnPendingProLaunchList = [
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'Department', displayName: "Department", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'CompanyName', displayName: "Company", width: "250" },
        { name: 'CompUnitName', displayName: "Comp Unit  ", width: "250" }
    ];

    $scope.gridPendingProLaunchOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnPendingProLaunchList,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Pending_Project_For_Launching.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Pending Project For Launching Report", style: 'headerStyle' },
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
        $scope.gridPendingProLaunchOptions.data = [];
        $scope.frmRptPendingProLaunch.ProjectInfo = undefined;
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    }
});