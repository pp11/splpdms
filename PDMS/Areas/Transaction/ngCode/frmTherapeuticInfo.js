app.controller("myCtrl", function ($scope, $http) {
    $scope.EventPerm(33);
    $scope.btnSaveValue = "Save";
    $scope.Status = $scope.ActiveSts;

    $scope.GeTherapeuticInfoList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TherapeuticInfo/GeTherapeuticInfoList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#TherapeuticModal').modal('toggle');
                $scope.gridTherapeuticOptions.data = response.data;
            }
        }, function () {
            toastr.warning("No Data Found!");
        });
    };

    var columnTherapeuticList = [
        { name: 'TherapeuticID', displayName: "ID", visible: false },
        { name: 'TherapeuticCode', displayName: "Therapeutic Class Code", width: 180 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 500 },
        { name: 'Status', displayName: "Status", width: 175 }
    ];

    $scope.gridTherapeuticOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTherapeuticList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridTherapeuticOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.TherapeuticID;
        $scope.uiCode = row.entity.TherapeuticCode;
        $scope.TherapeuticName = row.entity.TherapeuticName;
        $scope.Status = row.entity.Status;
        $scope.btnSaveValue = "Update";
        $('#TherapeuticModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.TherapeuticID = $scope.uiID;
        $scope.SaveDb.TherapeuticCode = $scope.uiCode;
        $scope.SaveDb.TherapeuticName = $scope.TherapeuticName;
        $scope.SaveDb.Status = $scope.Status;

        if ($scope.uiCode == '' || typeof $scope.uiCode == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "TherapeuticInfo/InsertTherapeutic",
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
                url: MyApp.rootPath + "TherapeuticInfo/UpdateTherapeutic",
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
        $scope.TherapeuticName = "";
        $scope.Status = $scope.ActiveSts;
        $scope.btnSaveValue = "Save";
    };
});