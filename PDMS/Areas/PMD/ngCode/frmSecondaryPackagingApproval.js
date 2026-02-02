app.controller("SecondaryPackagingApprovalCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(153);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;
    $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SecondaryPackagingApproval/GetProjectList",
        }).then(function (response) {
            if (response.data != "") {
                $('#ProjectListModal').modal('show');
                $scope.gridProjectListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }
    var columnProjectList = [
        { name: 'SecondaryPackagingID', displayName: "SecondaryPackagingID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 180 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 500 },
        { name: 'DosageName', displayName: "Dosage Form", width: 200 }
    ];
    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };
    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickProject(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickProject = function (row) {
        $scope.SecondaryPackagingID = row.entity.SecondaryPackagingID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $('#ProjectListModal').modal('hide');
    };

    //Save Data
    $scope.SaveData = function () {
        var cApprovalDate = null;

        var approvalDate = new Date($scope.ApprovalDate.split("/").reverse().join("-"));
        cApprovalDate = (approvalDate.getMonth() + 1) + '/' + approvalDate.getDate() + '/' + approvalDate.getFullYear();

        $scope.SaveDb = {};

        $scope.SaveDb.SecondaryPkgApprovalDtlID = $scope.uiID;
        $scope.SaveDb.SecondaryPackagingID = $scope.SecondaryPackagingID;
        $scope.SaveDb.Department = $scope.frmSecondaryPackagingApproval.Department;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.ApprovalStatus = $scope.ApprovalStatus;
        $scope.SaveDb.ApprovalDate = cApprovalDate;

        $scope.SaveDb.EmployeeID = $scope.EmployeeID;
        $scope.SaveDb.DepartmentCode = $scope.DepartmentCode;

        $scope.SaveDb.Slno = $scope.Slno;
        $scope.SaveDb.AssignRole = $scope.AssignRole;

        $scope.SaveDb.Comments = $scope.Comments;

        if ($scope.uiID == '' || typeof $scope.uiID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "SecondaryPackagingApproval/InsertData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "SecondaryPackagingApproval/UpdateData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    //Search
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SecondaryPackagingApproval/SearchData"
        }).then(function (response) {
            if (response.data != "") {
                $('#SearchModal').modal('toggle');
                $scope.SearchGrid.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    var SearchColumnList = [

        { name: 'SecondaryPkgApprovalDtlID', displayName: "SecondaryPkgApprovalDtlID", visible: false },
        { name: 'SecondaryPackagingID', displayName: "SecondaryPackagingID", visible: false },

        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 150 },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: 150 },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 150 },

        { name: 'EmployeeID', displayName: "EmployeeID", visible: false },
        { name: 'DepartmentCode', displayName: "Departmen tCode", visible: false },
        { name: 'Slno', displayName: "Slno", visible: false },
        { name: 'AssignRole', displayName: "Department", width: 150 },
        { name: 'Comments', displayName: "Comments", width: 160 }

    ];
    $scope.SearchGrid = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: SearchColumnList,
        rowTemplate: SearchRowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.SearchGrid = gridApi;
        }
    };
    function SearchRowTemplate() {
        return '<div ng-dblclick="grid.appScope.SearchRowDblClick(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.SearchRowDblClick = function (row) {
        $scope.uiID = row.entity.SecondaryPkgApprovalDtlID;
        $scope.SecondaryPackagingID = row.entity.SecondaryPackagingID;

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ApprovalStatus = row.entity.ApprovalStatus;
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);

        $scope.EmployeeID = row.entity.EmployeeID;
        $scope.DepartmentCode = row.entity.DepartmentCode;
        $scope.Slno = row.entity.Slno;
        $scope.AssignRole = row.entity.AssignRole;
        $scope.Comments = row.entity.Comments;

        $scope.btnSaveValue = "Update";
        $('#SearchModal').modal('hide');
    };

    //Reset Data
    $scope.ResetData = function () {
        $scope.uiID = "";
        $scope.SecondaryPackagingID = "";

        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.ApprovalStatus = "Approved";
        $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());

        $scope.EmployeeID = "";
        $scope.DepartmentCode = "";
        $scope.Slno = "";
        $scope.AssignRole = "";
        $scope.Comments = "";

        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };
});