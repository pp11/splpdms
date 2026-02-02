app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(134);

    //*********** get Department List***************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "DepartmentInfo/GetActiveDepartmentInfoList"
    }).then(function (response) {
        $scope.DepartmentInfoes = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposal/GetProjectForReport"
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
        { name: 'Department', displayName: "Department", width: 80 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'ProposalNo', displayName: "Proposal No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 230 },
        { name: 'CompanyName', displayName: "Company", width: 120 },
        { name: 'CompUnitName', displayName: "Company Unit", width: 90 }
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
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $scope.CompanyName = row.entity.CompanyName;
        $scope.CompUnitName = row.entity.CompUnitName;
        $('#AllProjectModal').modal('hide');
    };

    $scope.DptCompleteActivityForReport = function() {
        $scope.gridDptCompleteActivityOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "NewProductProposal/DptCompleteActivityForReport",
            data: {
                proposalNo: $scope.ProposalNo,
                dptShortName: $scope.frmRptDptCompleteActivity.Department == undefined
                    ? ''
                    : $scope.frmRptDptCompleteActivity.Department.ShortName
            }
        }).then(function(response) {
                if (response.data.length > 0) {
                    $scope.gridDptCompleteActivityOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
            function() {
                toastr.warning("Error Occurred!");
            });
    };

    var columnDptCompleteActivityList = [
        { name: 'ActivityName', displayName: "Activity Name", width: "200" },
        { name: 'StartDate', displayName: "Start Date", cellFilter: 'FullDateTime', width: "100" },
        { name: 'EndDate', displayName: "End Date", cellFilter: 'FullDateTime', width: "100" },
        { name: 'ActivityStatus', displayName: "Activity Status", width: "450" },
        { name: 'DepartmentShortName', displayName: "Department ", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'CompanyName', displayName: "Company", width: "200" },
        { name: 'CompUnitName', displayName: "Comp Unit  ", width: "120" }
    ];

    $scope.gridDptCompleteActivityOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnDptCompleteActivityList,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Department_Wise_Complete_Activity_Details_Report.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: " ", style: 'headerStyle' },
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
        $scope.gridDptCompleteActivityOptions.data = [];
        $scope.ProposalNo = "";
        $scope.frmRptDptCompleteActivity.Department = undefined;
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    };
});