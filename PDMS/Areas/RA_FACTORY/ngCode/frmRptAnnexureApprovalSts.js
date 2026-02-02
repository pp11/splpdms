app.controller("myCtrl", function ($scope, $http, $filter) {
    //$scope.EventPerm(134);
    //$scope.GetProjectForReport = function () {
    //    $http({
    //        method: "GET",
    //        url: MyApp.rootPath + "PrepareAnnexure/GetProjectForAnnexReport"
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
    //    $scope.GenericStrength = $scope.frmRptAnnexureApprovalSts.ProjectInfo.GenericStrength;
    //    $scope.TherapeuticName = $scope.frmRptAnnexureApprovalSts.ProjectInfo.TherapeuticName;
    //    $scope.DosageName = $scope.frmRptAnnexureApprovalSts.ProjectInfo.DosageName;
    //    $scope.CompanyName = $scope.frmRptAnnexureApprovalSts.ProjectInfo.CompanyName;
    //    $scope.CompUnitName = $scope.frmRptAnnexureApprovalSts.ProjectInfo.CompUnitName;
    //};

    //$scope.GetProjectForReport();
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PrepareAnnexure/GetProjectForAnnexReport"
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
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 120 },
        { name: 'CompanyName', displayName: "Company", width: 150 },
        { name: 'CompUnitName', displayName: "Company Unit", width: 150 }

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

    $scope.EmpProjectMapDetails = function () {
        $scope.gridEmpProjectMapOptions.data = [];

        $http({
            method: "POST",
            url: MyApp.rootPath + "PrepareAnnexure/GetAnnexReportData",
            data: { projNo: $scope.ProjectNo }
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
        { name: 'StartDate', displayName: "Start Date", width: "90" },
        { name: 'EndDate', displayName: "End Date", width: "90" },
        { name: 'FDShareDate', displayName: "FD Share Date", width: "120" },
        { name: 'FDReviewDate', displayName: "FD Review Date", width: "140" },
        { name: 'ShareWithRAF', displayName: "Share With RA-F", width: "140" },
        { name: 'ForwardtoPMD', displayName: "Forward to PMD", width: "140" },
        { name: 'PMDReceiveDate', displayName: "PMD Receive Date", width: "140" },
        { name: 'ProposeToRA', displayName: "Propose To RA", width: "140" },
        { name: 'SubmittoDGDA', displayName: "Submit to DGDA", width: "160" },
        { name: 'ApprovedFromDGDA', displayName: "Approved From DGDA", width: "180" },
        { name: 'ValidUpToDate', displayName: "Valid UpTo Date", width: "150" },
        { name: 'AnnexureNo', displayName: "Annexure No", width: "120" },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: "100" }
    ];

    $scope.gridEmpProjectMapOptions = {
        enableFiltering: true,
        enableSorting: true,
        editable: false,
        enableColumnResizing: true,
        columnDefs: columnAnnexStatus,
        enableGridMenu: true,
        enableSelectAll: true,
        exporterCsvFilename: 'Rpt_Annex_Status.csv',
        exporterPdfDefaultStyle: { fontSize: 9, overflow: 'wordbreak' },
        exporterPdfTableStyle: { margin: [0, 0, 0, 0] },
        exporterPdfTableHeaderStyle: { fontSize: 10, bold: true, italics: false, color: 'black' },
        exporterPdfHeader: { text: "Annexure Approval Status Report", style: 'headerStyle' },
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