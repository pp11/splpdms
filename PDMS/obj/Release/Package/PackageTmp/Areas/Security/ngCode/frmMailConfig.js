app.controller("myCtrl", function ($scope, $http) {
    $scope.Act_Type = "I";
    $scope.btnSaveValue = "Save";
    $scope.EventPerm(155);

    $http({
        method: "GET",
        url: MyApp.rootPath + "DepartmentInfo/GetActiveDepartmentInfoList"
    }).then(function (response) {
        $scope.Departments = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });


    $http({
        method: "GET",
        url: MyApp.rootPath + "MLConf/GetMlList"
    }).then(function (response) {
        $scope.MLList = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetEmployeeList = function () {
        $scope.frmMailConfig.Emp_ID = undefined;
        $http({
            method: "POST",
            url: MyApp.rootPath + "EmployeeInfo/GetEmployeeByDept",
            data: { dptCode: $scope.frmMailConfig.Dept_Code }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.Employees = response.data;
                $scope.GetMlListBySubDeptUser();
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred!");
            });
    }


    $scope.GetHeadMenuList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MH/GetHeadMenuList"
        }).then(function (response) {
            $scope.MHListCombo = response.data;
        }, function () {
            toastr.error("Error Loading Menu Head");
        });
    };

    $scope.GetHeadMenuList();

    $scope.GetSubMenuList = function () {
        if ($scope.frmMailConfig.MH_ID == null || $scope.frmMailConfig.MH_ID === "") {
            toastr.warning("Please Select Menu Head!");
            return false;
        } else {
            $http({
                method: "POST",
                url: MyApp.rootPath + "SM/GetSubMenuListNyMHID",
                data: { MH_ID: $scope.frmMailConfig.MH_ID.ID }
            }).then(function (response) {
                $scope.SMListCombo = response.data;
            },
                function () {
                    alert("Error Loading Category");
                });
        }
    };

    var columnList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'MH_ID', visible: false },
        { name: 'SM_ID', visible: false },
        { name: 'Nm', displayName: "Form Name" },
        { name: 'Dept_Code', visible: false },
        { name: 'DepartmentName', displayName: "Department" },
        { name: 'Emp_ID', visible: false },
        { name: 'EmployeeName', displayName: "Employee Name" },
        { name: 'DesignationName', displayName: "Designation" },
        { name: 'Mail_Body', displayName: "Mail Body" },
        { name: 'Mail_Sub', displayName: "Subject" },
        { name: 'Notify_For', displayName: "Notify Type" },
        { name: 'btnDelete', enableFiltering: false, enableSorting: false, displayName: "Delete", cellTemplate: '<button type="button" ng-click="grid.appScope.DeleteAccess(row.entity)">Delete</button>' },
    ];

    $scope.gridMLConfOptions = {
        enableFiltering: true,
        enableSorting: true,
        columnDefs: columnList,
        //rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridMLConfOptions = gridApi;
        }
    };

    $scope.GetMlListBySubDeptUser = function () {
        $scope.gridMLConfOptions.data = [];
        if ($scope.frmMailConfig.SM_ID == null || $scope.frmMailConfig.SM_ID === "") {
            toastr.warning("Please Select Form Name!");
            return false;
        }
        if ($scope.frmMailConfig.Dept_Code == null || $scope.frmMailConfig.Dept_Code === "") {
            toastr.warning("Please Select Department!");
            return false;
        }
        else {
            $http({
                method: "POST",
                url: MyApp.rootPath + "MLConf/GetMlListBySubDeptUser",
                data: { smID: $scope.frmMailConfig.SM_ID.ID, deptCode: $scope.frmMailConfig.Dept_Code }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridMLConfOptions.data = response.data;
                }
                else {
                    toastr.warning("No Data Found!");
                }
            },
                function () {
                    toastr.error("Error Loading Menu Grid");
                });
        };
    }

    $scope.SaveData = function () {
        $scope.SaveDb = {};

        $scope.SaveDb.SM_ID = $scope.frmMailConfig.SM_ID.ID;
        $scope.SaveDb.SM_Url = $scope.frmMailConfig.SM_ID.Url;
        $scope.SaveDb.MH_ID = $scope.frmMailConfig.MH_ID.ID;
        $scope.SaveDb.Act_Type = $scope.Act_Type;
        $scope.SaveDb.Dept_Code = $scope.frmMailConfig.Dept_Code;
        $scope.SaveDb.Emp_ID = $scope.frmMailConfig.Emp_ID.EmployeeID;
        $scope.SaveDb.ML_ID = $scope.frmMailConfig.ML_ID;
        $scope.SaveDb.Notify_For = $scope.Notify_For;
        $scope.SaveDb.ID = $scope.uiID;

        if ($scope.uiID === '' || typeof $scope.uiID === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "MLConf/InsertMlConf",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                $scope.GetMlListBySubDeptUser();
                OperationMsg(response.data.Mode);
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "MLConf/UpdateMlConf",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function () {
                $scope.GetMlListBySubDeptUser();
                OperationMsg(response.data.Mode);
            });
        }
    }

    $scope.DeleteAccess = function (row) {
        $scope.ID = row.ID;

        if ($scope.ID !== '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "MLConf/DeleteMlConf",
                datatype: "json",
                data: { ID: $scope.ID }
            }).then(function () {
                $scope.GetMlListBySubDeptUser();
                OperationMsg("U");
            });
        }
    }

    //function rowTemplate() {
    //    return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
    //        '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    //}

    //$scope.rowDblClickComp = function (row) {

    //    $scope.MH_ID = row.entity.MH_ID;
    //    $scope.SM_ID = row.entity.SM_ID;
    //    $scope.frmMailConfig.Dept_Code = row.entity.Dept_Code;
    //    $scope.frmMailConfig.Emp_ID = row.entity.Emp_ID;
    //    $scope.frmMailConfig.ML_ID = row.entity.ML_ID;
    //};

    $scope.Reset = function () {
        $scope.frmMailConfig.MH_ID = undefined;
        $scope.frmMailConfig.SM_ID = undefined;
        $scope.frmMailConfig.Dept_Code = undefined;
        $scope.frmMailConfig.Emp_ID = undefined;
        $scope.frmMailConfig.ML_ID = undefined;

        $scope.gridMLConfOptions.data = [];
    };
});