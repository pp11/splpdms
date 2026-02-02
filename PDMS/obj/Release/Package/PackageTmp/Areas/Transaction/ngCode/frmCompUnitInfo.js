app.controller("compUnitInfoCtrl", function ($scope, $http) {
    $scope.EventPerm(34);
    $scope.btnSaveValue = "Save";
    $scope.UnitStatus = $scope.ActiveSts;

    $http({
        method: "GET",
        url: MyApp.rootPath + "CompanyInfo/GetActiveCompanyInfoList"
    }).then(function (response) {
        $scope.Companies = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetUnitList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CompUnitInfo/GetCompUnitInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#CompUnitInfoModal').modal('toggle');
                $scope.gridCompUnitInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    var columnUnitList = [
        { name: 'CompUnitID', displayName: "ID", visible: false },
        { name: 'CompUnitCode', displayName: "Unit Code", width: 145 },
        { name: 'CompUnitName', displayName: "Unit Name", width: 280 },
        { name: 'CompanyName', displayName: " Company", width: 340 },
        { name: 'CompanyCode', displayName: " CompanyCode", visible: false },
        { name: 'Status', displayName: "Status", width: 100 }
    ];

    $scope.gridCompUnitInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        // enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnUnitList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridUnitOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.UnitName = row.entity.CompUnitName;
        $scope.UnitCode = row.entity.CompUnitCode;
        $scope.UnitStatus = row.entity.Status;
        $scope.UnitID = row.entity.CompUnitID;
        $scope.frmCompUnitInfo.CompanyCode = row.entity.CompanyCode;
        $scope.btnSaveValue = "Update";
        $('#CompUnitInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.CompUnitName = $scope.UnitName;
        $scope.SaveDb.CompUnitCode = $scope.UnitCode;
        $scope.SaveDb.Status = $scope.UnitStatus;
        $scope.SaveDb.CompUnitID = $scope.UnitID;
        $scope.SaveDb.CompanyCode = $scope.frmCompUnitInfo.CompanyCode;

        if ($scope.UnitID == '' || typeof $scope.UnitID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "CompUnitInfo/InsertCompUnitInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.UnitID = response.data.ID;
                        $scope.UnitCode = response.data.Code;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "CompUnitInfo/UpdateCompUnitInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.UnitID = response.data.ID;
                        $scope.UnitCode = response.data.Code;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.UnitName = "";
        $scope.UnitCode = "";
        $scope.UnitStatus = $scope.ActiveSts;
        $scope.UnitID = "";
        $scope.frmCompUnitInfo.CompanyCode = undefined;
        $scope.btnSaveValue = "Save";
    };
});