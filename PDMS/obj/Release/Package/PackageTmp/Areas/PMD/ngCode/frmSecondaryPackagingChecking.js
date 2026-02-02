app.controller("SecondaryPackagingCheckingCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(152);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.isDisable = false;
    var index = null;
    $scope.CheckDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SecondaryPackagingChecking/GetProjectList",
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
        var cCheckDate = null;

        var checkDate = new Date($scope.CheckDate.split("/").reverse().join("-"));
        cCheckDate = (checkDate.getMonth() + 1) + '/' + checkDate.getDate() + '/' + checkDate.getFullYear();

        $scope.SaveDb = {};

        $scope.SaveDb.SecondaryPackagingCheckDtlID = $scope.uiID;
        $scope.SaveDb.SecondaryPackagingID = $scope.SecondaryPackagingID;
        $scope.SaveDb.Department = $scope.frmSecondaryPackagingChecking.Department;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.CheckStatus = $scope.CheckStatus;
        $scope.SaveDb.CheckDate = cCheckDate;

        $scope.SaveDb.EmployeeID = $scope.EmployeeID;
        $scope.SaveDb.DepartmentCode = $scope.DepartmentCode;

        $scope.SaveDb.Slno = $scope.Slno;
        $scope.SaveDb.AssignRole = $scope.AssignRole;

        $scope.SaveDb.Comments = $scope.Comments;

        if ($scope.uiID == '' || typeof $scope.uiID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "SecondaryPackagingChecking/InsertData",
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
                url: MyApp.rootPath + "SecondaryPackagingChecking/UpdateData",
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
            url: MyApp.rootPath + "SecondaryPackagingChecking/SearchData"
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

        { name: 'SecondaryPackagingCheckDtlID', displayName: "SecondaryPackagingCheckDtlID", visible: false },
        { name: 'SecondaryPackagingID', displayName: "SecondaryPackagingID", visible: false },

        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 150 },
        { name: 'CheckStatus', displayName: "Checking Status", width: 150 },
        { name: 'CheckDate', displayName: "Check Date", cellFilter: "FullDateTime", width: 100 },

        { name: 'EmployeeID', displayName: "EmployeeID", visible: false },
        { name: 'DepartmentCode', displayName: "Departmen tCode", visible: false },
        { name: 'Slno', displayName: "Slno", visible: false },
        { name: 'AssignRole', displayName: "Department", width: 150 },
        { name: 'Comments', displayName: "Comments", width: 160 },

        { name: 'ApprovalStatus', displayName: "Approval Status", width: 150 }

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
        $scope.uiID = row.entity.SecondaryPackagingCheckDtlID;
        $scope.SecondaryPackagingID = row.entity.SecondaryPackagingID;

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.CheckStatus = row.entity.CheckStatus;
        $scope.CheckDate = $filter('FullDateTime')(row.entity.CheckDate);

        $scope.EmployeeID = row.entity.EmployeeID;
        $scope.DepartmentCode = row.entity.DepartmentCode;
        $scope.Slno = row.entity.Slno;
        $scope.AssignRole = row.entity.AssignRole;
        $scope.Comments = row.entity.Comments;

        $scope.btnSaveValue = "Update";
        $('#SearchModal').modal('hide');

        if (row.entity.ApprovalStatus === "" || row.entity.ApprovalStatus === undefined || row.entity.ApprovalStatus === null || row.entity.ApprovalStatus === "NotApproved" || row.entity.ApprovalStatus === "OnHold") {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
    };

    //Reset Data
    $scope.ResetData = function () {
        $scope.uiID = "";
        $scope.SecondaryPackagingID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.CheckStatus = "Approved";
        $scope.CheckDate = $.datepicker.formatDate('dd/mm/yy', new Date());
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