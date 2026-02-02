app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(134);
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PMD/GanttChart/GetProjectForReport"
        }).then(function (response) {
            if (response.data.length>0) {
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
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250 },
        { name: 'CompanyName', displayName: "Company", width: 100 },
        { name: 'CompUnitName', displayName: "Company Unit", width: 200 }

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
        $scope.gridGanttChartOptions.data = [];
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $scope.CompanyName = row.entity.CompanyName;
        $scope.CompUnitName = row.entity.CompUnitName;
        $('#AllProjectModal').modal('hide');
    };


    $scope.GanttChartForReport = function() {
        $scope.gridGanttChartOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "PMD/GanttChart/GanttChartForReport",
            data: { projNo: $scope.ProjectNo }
        }).then(function(response) {
                if (response.data.length > 0) {
                    $scope.gridGanttChartOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
            function(response) {
                toastr.warning("Error Occurred!");
            });
    };

    var columnGanttChartList = [
        { name: 'ActivityID', displayName: "ActivityTaskID", visible: false },
        { name: 'ActivityName', displayName: "Activity Name", width: "200" },
        { name: 'ActivityTaskID', displayName: "ActivityTaskID", visible: false },
        { name: 'TaskName', displayName: "Task Name", width: "300" },
        { name: 'StartDate', displayName: "Start Date", width: "120" },
        { name: 'EndDate', displayName: "End Date", width: "120" },
        { name: 'Remarks', displayName: "Remarks", width: "120" },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: "120" },
        //{ name: 'DepartmentName', displayName: "Department", width: "120" },
        { name: 'EnteredDate', displayName: "Entered Date", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "200" },
        { name: 'CompanyName', displayName: "Company", width: "200" },
        { name: 'CompUnitName', displayName: "Comp Unit", width: "150" }
    ];

    $scope.gridGanttChartOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnGanttChartList,

        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Gantt_Chart.csv',
        exporterPdfDefaultStyle: { fontSize: 9 },
        exporterPdfTableStyle: { margin: [0, 10, 10, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Gantt Chaet Report ", style: 'headerStyle' },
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
        $scope.gridGanttChartOptions.data = [];
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticName = "";
        $scope.DosageName = "";
        $scope.CompanyName = "";
        $scope.CompUnitName = "";
    }
});