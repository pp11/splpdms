app.controller("packSizeInfoCtrl", function ($scope, $http) {
    $scope.EventPerm(38);
    $scope.btnSaveValue = "Save";
    $scope.PackSizeStatus = $scope.ActiveSts;

    $scope.GetPackSizeList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PackSizeInfo/GetPackSizeInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#PackSizeModal').modal('toggle');
                $scope.gridPackSizeOptions.data = response.data;
            } else {
                toastr.warning('No Data found!');
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnPackSizeList = [
        { name: 'PackSizeID', displayName: "ID", visible: false },
        { name: 'PackSizeCode', displayName: "Pack Size Code", width: 190 },
        { name: 'PackSizeName', displayName: "Pack Size Name", width: 500 },
        { name: 'Status', displayName: "Status", width: 180 }
    ];

    $scope.gridPackSizeOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPackSizeList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridPackSizeOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.PackSizeName = row.entity.PackSizeName;
        $scope.PackSizeCode = row.entity.PackSizeCode;
        $scope.PackSizeStatus = row.entity.Status;
        $scope.PackSizeID = row.entity.PackSizeID;
        $scope.btnSaveValue = "Update";
        $('#PackSizeModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.PackSizeName = $scope.PackSizeName;
        $scope.SaveDb.PackSizeCode = $scope.PackSizeCode;
        $scope.SaveDb.Status = $scope.PackSizeStatus;
        $scope.SaveDb.PackSizeID = $scope.PackSizeID;

        if ($scope.PackSizeID == '' || typeof $scope.PackSizeID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "PackSizeInfo/InsertPackSizeInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.PackSizeCode = response.data.Code;
                        $scope.PackSizeID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "PackSizeInfo/UpdatePackSizeInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.PackSizeCode = response.data.Code;
                        $scope.PackSizeID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.PackSizeName = "";
        $scope.PackSizeCode = "";
        $scope.PackSizeStatus = $scope.ActiveSts;
        $scope.PackSizeID = "";
        $scope.btnSaveValue = "Save";
    };
});