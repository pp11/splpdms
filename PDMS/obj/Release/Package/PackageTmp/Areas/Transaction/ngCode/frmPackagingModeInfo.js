app.controller("myCtrl", function ($scope, $http) {
    $scope.EventPerm(35);
    $scope.btnSaveValue = "Save";
    $scope.Status = $scope.ActiveSts;

    $scope.GetPackagingModeInfoList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PackagingModeInfo/GetPackagingModeInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#PackagingModal').modal('toggle');
                $scope.gridPackagingOptions.data = response.data;
            }
            else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("No Data Found!");
        });
    };

    var columnPackagingList = [
        { name: 'PackagingID', displayName: "ID", visible: false },
        { name: 'PackagingCode', displayName: "Packaging Code", width: 190 },
        { name: 'PackagingName', displayName: "Packaging Name", width: 500 },
        { name: 'PackagingDetails', visible: false },
        { name: 'Status', displayName: "Status", width: 175 }
    ];

    $scope.gridPackagingOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPackagingList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridPackagingOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.PackagingID;
        $scope.uiCode = row.entity.PackagingCode;
        $scope.PackagingName = row.entity.PackagingName;
        $scope.PackagingDetails = row.entity.PackagingDetails;
        $scope.Status = row.entity.Status;
        $scope.btnSaveValue = "Update";
        $('#PackagingModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.PackagingID = $scope.uiID;
        $scope.SaveDb.PackagingCode = $scope.uiCode;
        $scope.SaveDb.PackagingName = $scope.PackagingName;
        $scope.SaveDb.PackagingDetails = $scope.PackagingDetails;
        $scope.SaveDb.Status = $scope.Status;

        if ($scope.uiCode === '' || typeof $scope.uiCode === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "PackagingModeInfo/InsertPackagingMode",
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
                url: MyApp.rootPath + "PackagingModeInfo/UpdatePackagingMode",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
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
        $scope.PackagingName = "";
        $scope.PackagingDetails = "";
        $scope.Status = $scope.ActiveSts;
        $scope.btnSaveValue = "Save";
    };
});