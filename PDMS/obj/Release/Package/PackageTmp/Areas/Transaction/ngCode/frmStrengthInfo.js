app.controller("myCtrl", function ($scope, $http) {
    $scope.EventPerm(32);
    $scope.btnSaveValue = "Save";
    $scope.Status = $scope.ActiveSts;

    $scope.GeStrengthInfoList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StrengthInfo/GeStrengthInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#StrengthModal').modal('toggle');
                $scope.gridStrengthOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("No Data Found!");
        });
    };

    var columnStrengthList = [
        { name: 'StrengthID', displayName: "ID", visible: false },
        { name: 'StrengthCode', displayName: "Strength Code", width: 190 },
        { name: 'StrengthName', displayName: "Strength Name", width: 500 },
        { name: 'Status', displayName: "Status", width: 175 }
    ];

    $scope.gridStrengthOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnStrengthList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridStrengthOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.StrengthID;
        $scope.uiCode = row.entity.StrengthCode;
        $scope.StrengthName = row.entity.StrengthName;
        $scope.Status = row.entity.Status;
        $scope.btnSaveValue = "Update";
        $('#StrengthModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.StrengthID = $scope.uiID;
        $scope.SaveDb.StrengthCode = $scope.uiCode;
        $scope.SaveDb.StrengthName = $scope.StrengthName;
        $scope.SaveDb.Status = $scope.Status;

        if ($scope.uiCode == '' || typeof $scope.uiCode == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "StrengthInfo/InsertStrength",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.uiCode = response.data.Code;
                        $scope.uiID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "StrengthInfo/UpdateStrength",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.uiCode = response.data.Code;
                        $scope.uiID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.uiCode = "";
        $scope.uiID = "";
        $scope.StrengthName = "";
        $scope.Status = $scope.ActiveSts;
        $scope.btnSaveValue = "Save";
    };
});