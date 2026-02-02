
app.controller("targetMarketInfoCtrl", function ($scope, $http) {
    $scope.EventPerm(21);
    $scope.btnSaveValue = "Save";
    $scope.MarketStatus = $scope.ActiveSts;

    $scope.GetTargetMarketList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TargetMarketInfo/GetTargetMarketList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#targetMarketInfoModal').modal('toggle');
                $scope.gridTargetMarketInfoOptions.data = response.data;
            }
            else {
                toastr.warning("No Data Found!");
            }
        }, function (response) {
            alert(response);
            toastr.warning("Error Occurred");
        });
    };

    var columnTargetMarketList = [
        { name: 'TargetMarketId', displayName: "ID", visible: false },
        { name: 'TargetMarketCode', displayName: "Target Market Code", width: 120 },
        { name: 'TargetMarketName', displayName: "Target Market Name", width: 280 },
        { name: 'Status', displayName: "Status", width: 80 }
    ];

    $scope.gridTargetMarketInfoOptions = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTargetMarketList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridTargetMarketOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.TargetMarketName = row.entity.TargetMarketName;
        $scope.TargetMarketCode = row.entity.TargetMarketCode;
        $scope.TargetMarketStatus = row.entity.Status;
        $scope.TargetMarketId = row.entity.TargetMarketId;
        $scope.btnSaveValue = "Update";
        $('#targetMarketInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.TargetMarketName = $scope.TargetMarketName;
        $scope.SaveDb.TargetMarketCode = $scope.TargetMarketCode;
        $scope.SaveDb.Status = $scope.TargetMarketStatus;
        $scope.SaveDb.TargetMarketId = $scope.TargetMarketId;

        if ($scope.TargetMarketId === '' || typeof $scope.TargetMarketId === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "TargetMarketInfo/InsertTargetMarketInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode !== "Unique") {
                        $scope.TargetMarketId = response.data.ID;
                        $scope.TargetMarketCode = response.data.Code;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "TargetMarketInfo/UpdateTargetMarketInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode !== "Unique") {
                        $scope.TargetMarketId = response.data.ID;
                        $scope.TargetMarketCode = response.data.Code;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.TargetMarketName = "";
        $scope.TargetMarketCode = "";
        $scope.TargetMarketStatus = $scope.ActiveSts;
        $scope.TargetMarketId = "";
        $scope.btnSaveValue = "Save";
    };
});