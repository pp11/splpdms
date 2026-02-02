app.controller("myCtrl", function ($scope, $http) {
    $scope.EventPerm(42);
    $scope.btnSaveValue = "Save";

    $scope.GetEmployeeList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "UserLogin/GetRemainingEmployee"
        }).then(function (response) {
            if (response.data !== "") {
                $scope.Employees = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    // $scope.GetEmployeeList();

    $scope.GetUserLoginList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "UserLogin/GetUserLoginList"
        }).then(function (response) {
            if (response.data !== "") {
                $('#UserLoginModal').modal('toggle');
                $scope.gridUserLoginOptions.data = response.data;
            }
        }, function () {
            toastr.warning("No Data Found!");
        });
    };

    var columnUserLoginList = [
        { name: 'LogID', displayName: "ID", visible: false },
        { name: 'EmployeeID', displayName: "ID", visible: false },
        { name: 'EmployeeName', displayName: "Employee" },
        { name: 'Username', displayName: "User Name" },
        { name: 'Password', visible: false },
        { name: 'Status', displayName: "Status" }
    ];

    $scope.gridUserLoginOptions = {
        enableFiltering: true,
        enableSorting: true,
        columnDefs: columnUserLoginList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridUserLoginOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.uiID = row.entity.LogID;
        $scope.frmLoginCreate.EmployeeID = row.entity.EmployeeID;
        $scope.Username = row.entity.Username;
        $scope.Password = row.entity.Password;
        $scope.RePassword = row.entity.Password;
        $scope.Status = row.entity.Status;
        $scope.btnSaveValue = "Update";
        $('#UserLoginModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.LogID = $scope.uiID;
        $scope.SaveDb.EmployeeID = $scope.frmLoginCreate.EmployeeID;
        $scope.SaveDb.Username = $scope.Username;
        $scope.SaveDb.Password = $scope.Password;
        $scope.SaveDb.Status = $scope.Status;

        if ($scope.uiID === '' || typeof $scope.uiID === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "UserLogin/InsertUser",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.Code;
                    $scope.GetEmployeeList();
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "UserLogin/UpdateUser",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.Code;
                    $scope.GetEmployeeList();
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.frmLoginCreate.EmployeeID = undefined;
        $scope.Employees = [];
        $scope.Username = "";
        $scope.Password = "";
        $scope.RePassword = "";
        $scope.Status = "";
        $scope.btnSaveValue = "Save";
    };
});