app.controller("countryInfoCtrl", function ($scope, $http) {
    //my
    $scope.EventPerm(26);
    $scope.btnSaveValue = "Save";
    $scope.CountryStatus = $scope.ActiveSts;

    $scope.GetCountryList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CountryInfo/GetCountryList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#countryInfoModal').modal('toggle');
                $scope.gridCountryInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    var columnCountryList = [
        { name: 'CountryID', displayName: "ID", visible: false },
        { name: 'CountryCode', displayName: "Country Code", width: 160 },
        { name: 'CountryName', displayName: "Country Name", width: 300 },
        { name: 'ShortName', displayName: "Short Name", width: 280 },
        { name: 'Status', displayName: "Status", width: 120 }
    ];

    $scope.gridCountryInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnCountryList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridCountryOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.CountryName = row.entity.CountryName;
        $scope.CountryCode = row.entity.CountryCode;
        $scope.CountryShortName = row.entity.ShortName;
        $scope.CountryStatus = row.entity.Status;
        $scope.CountryID = row.entity.CountryID;
        $scope.btnSaveValue = "Update";
        $('#countryInfoModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.CountryName = $scope.CountryName;
        $scope.SaveDb.CountryCode = $scope.CountryCode;
        $scope.SaveDb.ShortName = $scope.CountryShortName;
        $scope.SaveDb.Status = $scope.CountryStatus;
        $scope.SaveDb.CountryID = $scope.CountryID;

        if ($scope.CountryID == '' || typeof $scope.CountryID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "CountryInfo/InsertCountryInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.CountryCode = response.data.Code;
                        $scope.CountryID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "CountryInfo/UpdateCountryInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.CountryCode = response.data.Code;
                        $scope.CountryID = response.data.ID;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.CountryName = "";
        $scope.CountryCode = "";
        $scope.CountryShortName = "";
        $scope.CountryStatus = $scope.ActiveSts;
        $scope.CountryID = "";

        $scope.btnSaveValue = "Save";
    };
});