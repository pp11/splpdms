app.controller("currencyInfoCtrl", function ($scope, $http, $interval) {
    $scope.EventPerm(27);
    $scope.btnSaveValue = "Save";
    $scope.CurrencyStatus = $scope.ActiveSts;

    $scope.GetCurrencyList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CurrencyInfo/GetCurrencyList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#CurrencyInfoModal').modal('toggle');
                $scope.gridCurrencyInfoOptions.data = response.data;
                // $scope.tableHeight = getTableHeightDemo($scope.totalPage, $scope.currentPage, $scope.pageSize, $scope.gridCurrencyInfoOptions.data.length);
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    var columnCurrencyList = [
        { name: 'CurrencyID', displayName: "ID", visible: false },
        { name: 'CurrencyCode', displayName: "Currency Code", width: 160 },
        { name: 'CurrencyName', displayName: "Currency Name", width: 300 },
        { name: 'ShortName', displayName: "Short Name", width: 280 },
        { name: 'Status', displayName: "Status", width: 120 }
    ];
    var paginationOptions = {
        pageNumber: 1,
        pageSize: 4,
    };
    $scope.currentPage = 1;
    $scope.pageSize = paginationOptions.pageSize;

    $scope.gridCurrencyInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        rowHeight: 30,
        paginationPageSizes: [$scope.pageSize, $scope.pageSize * 2, $scope.pageSize * 3],
        paginationPageSize: paginationOptions.pageSize,
        //paginationPageSizes: [4,8, 16, 24],
        //paginationPageSize: 4,
        columnDefs: columnCurrencyList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridApi = gridApi;
            //$scope.visibleDataLength =gridApi.core.getVisibleRows().length;
            gridApi.pagination.on.paginationChanged($scope, function (newPage, pageSize) {
                paginationOptions.pageNumber = newPage;
                paginationOptions.pageSize = pageSize;
                $scope.pageSize = pageSize;
                $scope.currentPage = newPage;
                $scope.visibleDataLength = gridApi.core.getVisibleRows().length;
                //var pSize = $scope.pageSize;
                //var tItems = $scope.gridCurrencyInfoOptions.totalItems;
                //var a = tItems / pSize;
                //$scope.totalPage = Math.ceil(a);
            });
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.CurrencyName = row.entity.CurrencyName;
        $scope.CurrencyCode = row.entity.CurrencyCode;
        $scope.CurrencyShortName = row.entity.ShortName;
        $scope.CurrencyStatus = row.entity.Status;
        $scope.CurrencyID = row.entity.CurrencyID;
        $scope.btnSaveValue = "Update";
        $('#CurrencyInfoModal').modal('hide');
    };
    $scope.getTableHeight = function () {
        var rowHeight = 60; // your row height
        var headerHeight = 70; // your header height
        var footerHeight = 50;
        return {
            height: ($scope.gridCurrencyInfoOptions.data.length * rowHeight + headerHeight + footerHeight) + "px"
        };
    };
    ////////////////////////////////////////////////////////////////////////////////////
    // $scope.tableHeight = 'height: 600px';
    function getTableHeightDemo(totalItems, currentPage, pageSize, dataLen, visibleDataLength) {
        var totalPage = Math.ceil(totalItems / pageSize);
        var rowHeight = 30; // row height
        var headerHeight = 50; // header height
        var footerHeight = 65; // bottom scroll bar height
        var totalH = 0;
        if (totalPage > 1) {
            if (currentPage < totalPage) {
                totalH = pageSize * rowHeight + headerHeight + footerHeight;
            } else {
                var lastPageSize = dataLen % pageSize;
                if (lastPageSize === 0) {
                    totalH = pageSize * rowHeight + headerHeight + footerHeight;
                } else {
                    totalH = lastPageSize * rowHeight + headerHeight + footerHeight;
                }
            }
            //console.log(totalH);
        } else {
            totalH = visibleDataLength * rowHeight + headerHeight + footerHeight;
        }
        return 'height: ' + (totalH) + 'px';
    }
    $interval(function () {
        //var RowsVisible = $(".ui-grid-row").length;
        var RowsVisibles = $scope.gridApi.core.getVisibleRows().length;

        $scope.tableHeight = getTableHeightDemo($scope.gridCurrencyInfoOptions.totalItems,
            $scope.currentPage, $scope.pageSize,
            $scope.gridCurrencyInfoOptions.data.length, RowsVisibles);
        // console.log($scope.tableHeight);
        $scope.gridApi.grid.handleWindowResize();
        $scope.gridApi.core.refresh();
    }, 200);

    ///////////////////////////////////////////////////////////////////////////////

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.CurrencyName = $scope.CurrencyName;
        $scope.SaveDb.CurrencyCode = $scope.CurrencyCode;
        $scope.SaveDb.ShortName = $scope.CurrencyShortName;
        $scope.SaveDb.Status = $scope.CurrencyStatus;
        $scope.SaveDb.CurrencyID = $scope.CurrencyID;

        if ($scope.CurrencyID === '' || typeof $scope.CurrencyID === 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "CurrencyInfo/InsertCurrencyInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.CurrencyCode = response.data.Code;
                        $scope.CurrencyID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "CurrencyInfo/UpdateCurrencyInfo",
                datatype: "json",
                data: JSON.stringify($scope.SaveDb)
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    if (response.data.Mode != "Unique") {
                        $scope.CurrencyCode = response.data.Code;
                        $scope.CurrencyID = response.data.ID;
                    }
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.CurrencyName = "";
        $scope.CurrencyCode = "";
        $scope.CurrencyShortName = "";
        $scope.CurrencyID = "";
        $scope.btnSaveValue = "Save";
        $scope.CurrencyStatus = $scope.ActiveSts;
    };
});