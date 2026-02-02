app.controller("myCtrl", function ($scope, $http) {
    $scope.btnSaveValue = "Save";
    $scope.EventPerm(151);

    $scope.GetRoleList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "RL/GetRoleList"
        }).then(function (response) {
            $scope.RLListCombo = response.data;
        }, function () {
            toastr.error("Error Loading Role");
        });
    };

    $scope.GetRoleList();

    $scope.GetReportFormList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "RPTConf/GetReportFormList"
        }).then(function (response) {
            $scope.FormListCombo = response.data;
        }, function () {
            toastr.error("Error Loading Menu Head");
        });
    };

    $scope.GetReportFormList();

    $scope.GetReportsByForm = function () {
        if ($scope.FormName == null || $scope.FormName === "") {
            toastr.warning("Please Select Report Form First!");
            return false;
        }
        else {
            $http({
                method: "POST",
                url: MyApp.rootPath + "RPTConf/GetReportsByForm",
                data: { frmName: $scope.FormName }
            }).then(function (response) {
                $scope.RptListCombo = response.data;

                if ($scope.RL_ID == null || $scope.RL_ID === "") {
                    toastr.warning("Please Select Role Name!");
                    return false;
                }
                else {
                    $scope.GetRoleWiseReports();
                }
                return false;
            }, function () {
                alert("Error Loading Category");
            });
        }
        return false;
    };

    var columnRptConfList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'RL_ID', displayName: "Name", visible: false },
        { name: 'Nm', displayName: "Role" },
        { name: 'FormName', displayName: "Report Form" },
        { name: 'Rpt_ID', displayName: "Department", visible: false },
        { name: 'ReportName', displayName: "Report Name" },
        { name: 'SM_ID', displayName: "Sequence", visible: false },
        { name: 'btnDelete', enableFiltering: false, enableSorting: false, displayName: "Delete", cellTemplate: '<button type="button" ng-click="grid.appScope.DeleteAccess(row.entity)">Delete</button>' }
    ];

    $scope.gridRPTConfOptions = {
        enableFiltering: true,
        enableSorting: true,
        columnDefs: columnRptConfList,
        onRegisterApi: function (gridApi) {
            $scope.gridRPTConfOptions = gridApi;
        }
    };

    $scope.GetRoleWiseReports = function () {
        $scope.gridRPTConfOptions.data = [];
        if ($scope.FormName == null || $scope.FormName === "") {
            toastr.warning("Please Select Reporting Form!");
            return false;
        }
        else {
            $http({
                method: "POST",
                url: MyApp.rootPath + "RPTConf/GetRoleWiseReports",
                data: { frmName: $scope.FormName, rlId: $scope.RL_ID }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridRPTConfOptions.data = response.data;
                }
                else {
                    toastr.warning("No Data Found!");
                }
            },
                function () {
                    toastr.error("Error Loading Menu Grid");
                });
        };
        return false;
    }

    $scope.SaveData = function () {
        $scope.SaveDb = {};

        $scope.SaveDb.FormName = $scope.FormName;
        $scope.SaveDb.Rpt_ID = $scope.Rpt_ID;
        $scope.SaveDb.RL_ID = $scope.RL_ID;

        $http({
            method: "post",
            url: MyApp.rootPath + "RPTConf/InsertRptConf",
            datatype: "json",
            data: JSON.stringify($scope.SaveDb)
        }).then(function () {
            $scope.GetReportsByForm();
            OperationMsg("I");
        });
    }

    $scope.DeleteAccess = function (row) {
        $scope.ID = row.ID;

        if ($scope.ID !== '') {
            $http({
                method: "post",
                url: MyApp.rootPath + "RPTConf/ReportDel",
                datatype: "json",
                data: { ID: $scope.ID }
            }).then(function () {
                $scope.GetReportsByForm();
                OperationMsg("U");
            });
        }
    }

    $scope.Reset = function () {
        $scope.RL_ID = "";
        $scope.Rpt_ID = "";
        $scope.FormName = "";

        $scope.gridRPTConfOptions.data = [];
    };
});