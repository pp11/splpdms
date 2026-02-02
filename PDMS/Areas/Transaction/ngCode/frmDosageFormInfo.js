app.controller("dosageFormInfoCtrl", function ($scope, $http) {
    $scope.EventPerm(30);
    $scope.btnSaveValue = "Save";
    $scope.DosageStatus = $scope.ActiveSts;

    $scope.GetDosageList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "DosageFormInfo/GetDosageList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#DosageFormInfoModal').modal('toggle');
                $scope.gridDosageFormInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    var columnDosageList = [
        { name: 'DosageID', displayName: "ID", visible: false },
        { name: 'DosageCode', displayName: "Dosage Form Code", width: 190 },
        { name: 'DosageName', displayName: "Dosage Form ", width: 500 },
        { name: 'Status', displayName: "Status", width: 175 }
    ];

    $scope.gridDosageFormInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        // enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnDosageList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridDosageFormInfoOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.DosageName = row.entity.DosageName;
        $scope.DosageCode = row.entity.DosageCode;
        $scope.DosageStatus = row.entity.Status;
        $scope.DosageID = row.entity.DosageID;
        $scope.btnSaveValue = "Update";
        $('#DosageFormInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.DosageName = $scope.DosageName;
        $scope.SaveDb.DosageCode = $scope.DosageCode;
        $scope.SaveDb.Status = $scope.DosageStatus;
        $scope.SaveDb.DosageID = $scope.DosageID;

        if ($scope.DosageID === '' || typeof $scope.DosageID === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "DosageFormInfo/InsertDosageFormInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.DosageCode = response.data.Code;
                        $scope.DosageID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "DosageFormInfo/UpdateDosageFormInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.DosageCode = response.data.Code;
                        $scope.DosageID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.DosageName = "";
        $scope.DosageCode = "";
        $scope.DosageStatus = $scope.ActiveSts;
        $scope.DosageID = "";
        $scope.btnSaveValue = "Save";
    };
});