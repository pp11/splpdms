app.controller("routeOfAdministrationCtrl", function ($scope, $http) {
    $scope.EventPerm(57);
    $scope.btnSaveValue = "Save";
    $scope.AdminStatus = $scope.ActiveSts;

    $scope.GetRouteOfAdminList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "RouteOfAdministration/GetRouteOfAdministrationList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#RouteOfAdministrationModal').modal('toggle');
                $scope.gridRouteOfAdministrationOptions.data = response.data;
            }
            else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnAdminList = [
        { name: 'RouteOfAdminID', displayName: "ID", visible: false },
        { name: 'RouteOfAdminCode', displayName: "Code" },
        { name: 'RouteOfAdminName', displayName: "Name" },
        { name: 'Status', displayName: "Status" }
    ];

    $scope.gridRouteOfAdministrationOptions = {
        enableFiltering: true,
        enableSorting: true,
        columnDefs: columnAdminList,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridAdminOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.AdminName = row.entity.RouteOfAdminName;
        $scope.uiCode = row.entity.RouteOfAdminCode;

        $scope.AdminStatus = row.entity.Status;
        $scope.uiCode = row.entity.RouteOfAdminID;
        $scope.btnSaveValue = "Update";
        $('#RouteOfAdministrationModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.RouteOfAdminName = $scope.AdminName;
        $scope.SaveDb.RouteOfAdminCode = $scope.uiCode;
        $scope.SaveDb.Status = $scope.AdminStatus;
        $scope.SaveDb.RouteOfAdminID = $scope.uiCode;

        if ($scope.uiID === '' || typeof $scope.uiID === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "RouteOfAdministration/InsertRouteOfAdministration",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.uiCode = response.data.Code;
                        $scope.uiID = response.data.ID;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "RouteOfAdministration/UpdateRouteOfAdministration",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.uiCode = response.data.Code;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.AdminName = "";
        $scope.uiCode = "";
        $scope.AdminStatus = $scope.ActiveSts;
        $scope.uiCode = "";
        $scope.btnSaveValue = "Save";
    };
});