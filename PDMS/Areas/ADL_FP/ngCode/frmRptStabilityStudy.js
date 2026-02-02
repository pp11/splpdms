app.controller("myCtrl", function ($scope, $http, $filter) {
    //$scope.EventPerm(134);
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StabilityStudy/GetProjectListForStabilityRpt"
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
        //{ name: 'ApprovedDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250 },
        { name: 'CompanyName', displayName: "Company", width: 100 },
        { name: 'CompUnitName', displayName: "Company Unit", width: 200 }
       // { name: 'TrialNo', displayName: "Trial No", width: 100 }

    ];

    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
        //onRegisterApi: function (gridApi) {
        //$scope.gridAllProjectOptions = gridApi;
        //}
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.gridEmpProjectMapOptions.data = [];
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $scope.CompanyName = row.entity.CompanyName;
        $scope.CompUnitName = row.entity.CompUnitName;
        $('#AllProjectModal').modal('hide');
    };
    //$scope.GetProjectinfo = function () {
    //    $scope.GenericStrength = $scope.frmRptStabilityStudy.ProjectInfo.GenericStrength;
    //    $scope.TherapeuticName = $scope.frmRptStabilityStudy.ProjectInfo.TherapeuticName;
    //    $scope.DosageName = $scope.frmRptStabilityStudy.ProjectInfo.DosageName;
    //    $scope.CompanyName = $scope.frmRptStabilityStudy.ProjectInfo.CompanyName;
    //    $scope.CompUnitName = $scope.frmRptStabilityStudy.ProjectInfo.CompUnitName;
    //};

    //$scope.GetProjectListForDTLStsRpt();

    $scope.EmpProjectMapDetails = function () {
        $scope.gridEmpProjectMapOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "StabilityStudy/GetStabilityRpt",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridEmpProjectMapOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnAnnexStatus = [
        { name: 'ProjectNo', visible: false },
        { name: 'GenericStrength', visible: false },
        { name: 'DosageName', visible: false },
        { name: 'TherapeuticName', visible: false },
        { name: 'BatchNo', displayName: "Batch No", width: "120" },
        { name: 'TrialNo', displayName: "Trial No", width: "120" },
        { name: 'TrialStartDate', displayName: "Trial Start Date", width: "120" },
        { name: 'TrialEndDate', displayName: "Trial End Date", width: "120" },
        { name: 'TestReqNo', displayName: "Test Req No", width: "120" },
        { name: 'FDTestReqDate', displayName: "Test Req Date", width: "120" },
        { name: 'Duration', displayName: "Duration", width: "100" },
        { name: 'StabilityStudyStartDate', displayName: "Stability Start Date", width: "150" },
        { name: 'StabilityStudyEndDate', displayName: "Stability End Date", width: "140" },
        { name: 'StabilityResult', displayName: "Result", width: "100" }
    ];

    $scope.gridEmpProjectMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnAnnexStatus,
        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Stability_Study.csv',
        exporterPdfDefaultStyle: { fontSize: 9, overflow: 'wordbreak' },
        exporterPdfTableStyle: { margin: [0, 0, 0, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Stability Study Report", style: 'headerStyle' },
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

    $scope.Reset = function () {
        $scope.gridEmpProjectMapOptions.data = [];
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    }
});