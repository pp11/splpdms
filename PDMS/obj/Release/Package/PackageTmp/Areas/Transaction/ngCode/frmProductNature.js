app.controller("productNatureCtrl", function ($scope, $http) {
    $scope.EventPerm(39);
    $scope.btnSaveValue = "Save";
    $scope.ProductNatureStatus = $scope.ActiveSts;

    $scope.GetProductNatureList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProductNature/GetProductNatureList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#ProductNatureModal').modal('toggle');
                $scope.gridProductNatureOptions.data = response.data;
            } else {
                toastr.warning('No Data found!');
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnProductNatureList = [
        { name: 'ProductNatureID', displayName: "ID", visible: false },
        { name: 'ProductNatureCode', displayName: "Product Nature Code", width: 190 },
        { name: 'ProductNatureName', displayName: "Product Nature Name", width: 500 },
        { name: 'Status', displayName: "Status", width: 180 }
    ];

    $scope.gridProductNatureOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProductNatureList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridProductNatureOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProductNatureName = row.entity.ProductNatureName;
        $scope.ProductNatureCode = row.entity.ProductNatureCode;
        $scope.ProductNatureStatus = row.entity.Status;
        $scope.ProductNatureID = row.entity.ProductNatureID;
        $scope.btnSaveValue = "Update";
        $('#ProductNatureModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.ProductNatureName = $scope.ProductNatureName;
        $scope.SaveDb.ProductNatureCode = $scope.ProductNatureCode;
        $scope.SaveDb.Status = $scope.ProductNatureStatus;
        $scope.SaveDb.ProductNatureID = $scope.ProductNatureID;

        if ($scope.ProductNatureID == '' || typeof $scope.ProductNatureID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "ProductNature/InsertProductNature",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.ProductNatureCode = response.data.Code;
                        $scope.ProductNatureID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "ProductNature/UpdateProductNature",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.ProductNatureCode = response.data.Code;
                        $scope.ProductNatureID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.ProductNatureName = "";
        $scope.ProductNatureCode = "";
        $scope.ProductNatureStatus = $scope.ActiveSts;
        $scope.ProductNatureID = "";
        $scope.btnSaveValue = "Save";
    };
});