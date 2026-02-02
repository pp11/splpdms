app.controller("MFRMarketAnalysisCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(6);
    $timeout(function () {
        $scope.EventPerm($scope.frmMFRMarketAnalysis.Department == "PMD" ? 6 : $scope.frmMFRMarketAnalysis.Department == "IMD" ? 203 : 0);
    }, 10);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.MFRMarketAnalysisDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;

    $scope.GetMFRMarketAnalysisList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRMarketAnalysis/GetMFRMarketAnalysisList",
            params: { department: $scope.frmMFRMarketAnalysis.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProposalModal').modal('show');
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    //*****grid MfrMarketAnalysis Dtl Options****************

    $http({
        method: "GET",
        url: MyApp.rootPath + "TherapeuticInfo/GetActiveTherapeuticClassList"
    }).then(function (response) {
        $scope.Therapeutics = response.data;
    });
    var columnMfrMarketAnalysisDtlList = [

        { name: 'TherapeuticCode', displayName: "TherapeuticClass", visible: false, width: "30" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", visible: true, width: "230" },
        { name: 'MarketSizeInTk', displayName: "Market Size (Cr. Tk.)", visible: true, width: "230" },
        { name: 'Growth', displayName: "Growth (%)", visible: true, width: "185" },
        { name: 'Evolution', displayName: "Evolution", visible: true, width: "185" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.editGridMfrMarketAnalysisDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridMfrMarketAnalysisDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.gridMfrMarketAnalysisDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrMarketAnalysisDtlList
        //rowTemplate: rowAvailableDosageTemplate()
    };

    $scope.showpopUpGridMfrMarketAnalysisDtlOptionsRow = function () {
        $scope.frmMarketAnalysisDtlModal.TherapeuticClassMAModal = undefined;
        $scope.MarketSizeInTkMAModal = "";
        $scope.GrowthMAModal = "";
        $scope.EvolutionMAModal = "";

        index = null;

        $('#MfrMarketAnalysisDtlModal').modal('show');
    };

    $scope.addItemGridMfrMarketAnalysisDtlOptionsRow = function () {
        if (index != null) {
            $scope.gridMfrMarketAnalysisDtlOptions.data.splice(index, 1);
        }
        $scope.gridMfrMarketAnalysisDtlOptions.data.push({
            TherapeuticCode: $scope.frmMarketAnalysisDtlModal.TherapeuticClassMAModal.TherapeuticCode,
            TherapeuticName: $scope.frmMarketAnalysisDtlModal.TherapeuticClassMAModal.TherapeuticName,
            MarketSizeInTk: $scope.MarketSizeInTkMAModal,
            Growth: $scope.GrowthMAModal,
            Evolution: $scope.EvolutionMAModal
        });

        $scope.frmMarketAnalysisDtlModal.TherapeuticClassMAModal = undefined;
        $scope.MarketSizeInTkMAModal = "";
        $scope.GrowthMAModal = "";
        $scope.EvolutionMAModal = "";

        index = null;

        $('#MfrMarketAnalysisDtlModal').modal('hide');
    };
    //$scope.addModalItemGridExistingProductOptions = function () {
    //};
    $scope.editGridMfrMarketAnalysisDtlOptionsRow = function (row) {
        $('#MfrMarketAnalysisDtlModal').modal('show');
        $scope.frmMarketAnalysisDtlModal.TherapeuticClassMAModal = row.entity;
        $scope.MarketSizeInTkMAModal = row.entity.MarketSizeInTk;
        $scope.GrowthMAModal = row.entity.Growth;
        $scope.EvolutionMAModal = row.entity.Evolution;
        index = $scope.gridMfrMarketAnalysisDtlOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridMfrMarketAnalysisDtlOptionsRow = function (row) {
        index = $scope.gridMfrMarketAnalysisDtlOptions.data.indexOf(row.entity);
        $scope.gridMfrMarketAnalysisDtlOptions.data.splice(index, 1);
    };

    //*********Competitive Market Situation : Direct Competitor *******

    $http({
        method: "GET",
        url: MyApp.rootPath + "CompanyInfo/GetOtherCompanyInfo"
    }).then(function (response) {
        $scope.Companies = response.data;
    });

    var columnMfrDirectCompititorDtlList = [

        { name: 'TherapeuticCode', displayName: "Therapeutic ", visible: false, width: "35" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", visible: true, width: "250" },
        { name: 'Brand', displayName: "Brand", width: "120" },
        { name: 'CompanyCode', displayName: " CompanyCode ", visible: false, width: "30" },
        { name: 'CompanyName', displayName: " Company ", visible: true, width: "200" },
        { name: 'MatValueInCr', displayName: " Value (Cr. Tk.)", visible: true, width: "120" },
        { name: 'MatShare', displayName: " Share (%) ", visible: true, width: "95" },
        { name: 'Growth', displayName: " Growth (%) ", visible: true, width: "95" },
        { name: 'Edit Action ', displayName: " Action ", enableFiltering: false, cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.editMfrDirectCompititorDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button>', width: "80" },
        {
            name: 'Delete Action', displayName: " Action ", enableFiltering: false,
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteMfrDirectCompititorDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspDelete</button>', width: "80"
        }
    ];

    $scope.gridMfrDirectCompititorDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrDirectCompititorDtlList
        //rowTemplate: rowAvailableDosageTemplate()
    };

    $scope.showPopUpMfrDirectCompititorDtlOptionsRow = function () {
        $scope.frmMfrDirectCompititorDtlModal.TherapeuticClassMDModal = undefined;
        $scope.frmMfrDirectCompititorDtlModal.CompanyMDModal = undefined;
        $scope.MatValueInCrMDModal = "";
        $scope.BrandMDModal = "";
        $scope.MatShareCrMDModal = "";
        $scope.GrowthMDModal = "";

        $('#MfrDirectCompititorDtlModal').modal('show');
    };

    $scope.addItemMfrDirectCompititorDtlOptionsRow = function () {
        if (index != null) {
            $scope.gridMfrDirectCompititorDtlOptions.data.splice(index, 1);
        }
        $scope.gridMfrDirectCompititorDtlOptions.data.push({
            TherapeuticCode: $scope.frmMfrDirectCompititorDtlModal.TherapeuticClassMDModal.TherapeuticCode,
            TherapeuticName: $scope.frmMfrDirectCompititorDtlModal.TherapeuticClassMDModal.TherapeuticName,
            Brand: $scope.BrandMDModal,
            CompanyCode: $scope.frmMfrDirectCompititorDtlModal.CompanyMDModal.CompanyCode,
            CompanyName: $scope.frmMfrDirectCompititorDtlModal.CompanyMDModal.CompanyName,
            MatValueInCr: $scope.MatValueInCrMDModal,
            MatShare: $scope.MatShareCrMDModal,
            Growth: $scope.GrowthMDModal
        });

        $scope.frmMfrDirectCompititorDtlModal.TherapeuticClassMDModal = undefined;
        $scope.frmMfrDirectCompititorDtlModal.CompanyMDModal = undefined;
        $scope.MatValueInCrMDModal = "";
        $scope.BrandMDModal = "";
        $scope.MatShareCrMDModal = "";
        $scope.GrowthMDModal = "";
        index = null;

        $('#MfrDirectCompititorDtlModal').modal('hide');
    };
    //$scope.addModalItemGridExistingProductOptions = function () {
    //};
    $scope.editMfrDirectCompititorDtlOptionsRow = function (row) {
        $('#MfrDirectCompititorDtlModal').modal('show');
        $scope.frmMfrDirectCompititorDtlModal.TherapeuticClassMDModal = row.entity;
        $scope.frmMfrDirectCompititorDtlModal.CompanyMDModal = row.entity;
        $scope.BrandMDModal = row.entity.Brand;
        $scope.MatValueInCrMDModal = row.entity.MatValueInCr;
        $scope.MatShareCrMDModal = row.entity.MatShare;
        $scope.GrowthMDModal = row.entity.Growth;
        index = $scope.gridMfrDirectCompititorDtlOptions.data.indexOf(row.entity);
    };
    $scope.deleteMfrDirectCompititorDtlOptionsRow = function (row) {
        var index = $scope.gridMfrDirectCompititorDtlOptions.data.indexOf(row.entity);
        $scope.gridMfrDirectCompititorDtlOptions.data.splice(index, 1);
    };

    //*********Competitive Market Situation : Indirect Competitor *******

    var columnMfrIndirectCompititorDtlList = [

        { name: 'TherapeuticCode', displayName: "Therapeutic ", visible: false, width: "35%" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", visible: true, width: "245" },
        { name: 'Brand', displayName: "Brand", visible: true, width: "145" },
        { name: 'CompanyCode', displayName: " CompanyCode ", visible: false },
        { name: 'CompanyName', displayName: " Company ", visible: true, width: "190" },
        { name: 'MatValueInCr', displayName: " Value (Cr. Tk.)", visible: true, width: "120" },
        { name: 'MatShare', displayName: " Share (%) ", visible: true, width: "80" },
        { name: 'Growth', displayName: " Growth (%) ", visible: true, width: "80" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm"  ng-click="grid.appScope.editMfrIndirectCompititorDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button>', width: "90" },
        {
            name: 'Delete Action', enableFiltering: false, displayName: "Action",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm"  ng-click="grid.appScope.deleteMfrIndirectCompititorDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspDelete</button>', width: "90"
        }
    ];

    $scope.gridMfrIndirectCompititorDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrIndirectCompititorDtlList
        //rowTemplate: rowAvailableDosageTemplate()
    };

    $scope.showPopUpMfrIndirectCompititorDtlOptionsRow = function () {
        $scope.frmMfrIndirectCompititorDtlModal.TherapeuticClassMIModal = undefined;
        $scope.frmMfrIndirectCompititorDtlModal.CompanyMIModal = undefined;
        $scope.MatValueInCrMIModal = "";
        $scope.BrandMIModal = "";
        $scope.MatShareCrMIModal = "";
        $scope.GrowthMIModal = "";

        $('#MfrIndirectCompititorDtlModal').modal('show');
    };

    $scope.addItemMfrIndirectCompititorDtlOptionsRow = function () {
        if (index != null) {
            $scope.gridMfrIndirectCompititorDtlOptions.data.splice(index, 1);
        }
        $scope.gridMfrIndirectCompititorDtlOptions.data.push({
            TherapeuticCode: $scope.frmMfrIndirectCompititorDtlModal.TherapeuticClassMIModal.TherapeuticCode,
            TherapeuticName: $scope.frmMfrIndirectCompititorDtlModal.TherapeuticClassMIModal.TherapeuticName,
            Brand: $scope.BrandMIModal,
            CompanyCode: $scope.frmMfrIndirectCompititorDtlModal.CompanyMIModal.CompanyCode,
            CompanyName: $scope.frmMfrIndirectCompititorDtlModal.CompanyMIModal.CompanyName,
            MatValueInCr: $scope.MatValueInCrMIModal,
            MatShare: $scope.MatShareCrMIModal,
            Growth: $scope.GrowthMIModal
        });

        $scope.frmMfrIndirectCompititorDtlModal.TherapeuticClassMIModal = undefined;
        $scope.frmMfrIndirectCompititorDtlModal.CompanyMIModal = undefined;
        $scope.MatValueInCrMIModal = "";
        $scope.BrandMIModal = "";
        $scope.MatShareCrMIModal = "";
        $scope.GrowthMIModal = "";
        index = null;

        $('#MfrIndirectCompititorDtlModal').modal('hide');
    };
    //$scope.addModalItemGridExistingProductOptions = function () {
    //};
    $scope.editMfrIndirectCompititorDtlOptionsRow = function (row) {
        $('#MfrIndirectCompititorDtlModal').modal('show');
        $scope.frmMfrIndirectCompititorDtlModal.TherapeuticClassMIModal = row.entity;
        $scope.frmMfrIndirectCompititorDtlModal.CompanyMIModal = row.entity;
        $scope.BrandMIModal = row.entity.Brand;
        $scope.MatValueInCrMIModal = row.entity.MatValueInCr;
        $scope.MatShareCrMIModal = row.entity.MatShare;
        $scope.GrowthMIModal = row.entity.Growth;
        index = $scope.gridMfrIndirectCompititorDtlOptions.data.indexOf(row.entity);
    };
    $scope.deleteMfrIndirectCompititorDtlOptionsRow = function (row) {
        index = $scope.gridMfrIndirectCompititorDtlOptions.data.indexOf(row.entity);
        $scope.gridMfrIndirectCompititorDtlOptions.data.splice(index, 1);
    };

    //*********Price of Leading Brands*******
    $http({
        method: "GET",
        url: MyApp.rootPath + "PackSizeInfo/GetActivePackSizeList"
    }).then(function (response) {
        $scope.PackSizes = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    var columnMfrLeadingBrandPriceDtlList = [

        { name: 'TherapeuticCode', displayName: "Therapeutic ", visible: false, width: "35" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", visible: true, width: "250" },
        { name: 'Brand', displayName: "Brand  ", visible: true, width: "200" },
        { name: 'PackSizeCode', displayName: " PackSizeCode ", visible: false, width: "30" },
        { name: 'PackSizeName', displayName: " Pack Size", visible: true, width: "150" },
        { name: 'PricePerPack', displayName: " Price Per Pack(TK)", visible: true, width: "120" },
        { name: 'PricePerUnit', displayName: " Unit Price (TK)", visible: true, width: "120" },
        { name: 'Edit Action ', displayName: " Action", enableFiltering: false, cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" " ng-click="grid.appScope.editMfrLeadingBrandPriceDtlOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>', width: "100" },
        {
            name: 'Delete Action', displayName: " Action", enableFiltering: false,
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm"  ng-click="grid.appScope.deleteMfrLeadingBrandPriceDtlOptionsRow(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>', width: "100"
        }
    ];

    $scope.gridMfrLeadingBrandPriceDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrLeadingBrandPriceDtlList
        //rowTemplate: rowAvailableDosageTemplate()
    };

    $scope.showPopUpMfrLeadingBrandPriceDtlOptionsRow = function () {
        $scope.frmMfrLeadingBrandPriceDtlModal.TherapeuticCode = undefined;
        $scope.frmMfrLeadingBrandPriceDtlModal.PackSizePLModal = undefined;
        //$scope.MatValueInCrMIModal = "";
        $scope.BrandPLModal = "";
        $scope.PricePerPackPLModal = "";
        $scope.PricePerUnitPLModal = "";

        index = null;
        $('#MfrLeadingBrandPriceDtlModal').modal('show');
    };

    $scope.addItemMfrLeadingBrandPriceDtlOptionsRow = function () {
        if (index != null) {
            $scope.gridMfrLeadingBrandPriceDtlOptions.data.splice(index, 1);
        }
        $scope.gridMfrLeadingBrandPriceDtlOptions.data.push({
            TherapeuticCode: $scope.frmMfrLeadingBrandPriceDtlModal.TherapeuticClassPLModal.TherapeuticCode,
            TherapeuticName: $scope.frmMfrLeadingBrandPriceDtlModal.TherapeuticClassPLModal.TherapeuticName,
            Brand: $scope.BrandPLModal,
            PackSizeCode: $scope.frmMfrLeadingBrandPriceDtlModal.PackSizePLModal.PackSizeCode,
            PackSizeName: $scope.frmMfrLeadingBrandPriceDtlModal.PackSizePLModal.PackSizeName,
            PricePerPack: $scope.PricePerPackPLModal,
            PricePerUnit: $scope.PricePerUnitPLModal
        });

        $scope.frmMfrLeadingBrandPriceDtlModal.TherapeuticCode = undefined;
        $scope.frmMfrLeadingBrandPriceDtlModal.PackSizePLModal = undefined;
        //$scope.MatValueInCrMIModal = "";
        $scope.BrandPLModal = "";
        $scope.PricePerPackPLModal = "";
        $scope.PricePerUnitPLModal = "";

        index = null;
        $('#MfrLeadingBrandPriceDtlModal').modal('hide');
    };
    //$scope.addModalItemGridExistingProductOptions = function () {
    //};
    $scope.editMfrLeadingBrandPriceDtlOptionsRow = function (row) {
        $('#MfrLeadingBrandPriceDtlModal').modal('show');
        $scope.frmMfrLeadingBrandPriceDtlModal.TherapeuticClassPLModal = row.entity;
        $scope.frmMfrLeadingBrandPriceDtlModal.PackSizePLModal = row.entity;
        $scope.BrandPLModal = row.entity.Brand;
        $scope.PricePerPackPLModal = row.entity.PricePerPack;
        $scope.PricePerUnitPLModal = row.entity.PricePerUnit;

        index = $scope.gridMfrLeadingBrandPriceDtlOptions.data.indexOf(row.entity);
    };
    $scope.deleteMfrLeadingBrandPriceDtlOptionsRow = function (row) {
        index = $scope.gridMfrLeadingBrandPriceDtlOptions.data.indexOf(row.entity);
        $scope.gridMfrLeadingBrandPriceDtlOptions.data.splice(index, 1);
    };

    //*****************Get Proposal Info ************

    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRMarketAnalysis/GetProposalInfo",
            params: { department: $scope.frmMFRMarketAnalysis.Department }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProposalModal').modal('show');
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };
    //***********all proposal grid*********************
    var columnAllProposalList = [

        { name: 'MfrID', displayName: "MfrID", visible: false },
        { name: 'MfrNo', displayName: "Mfr No", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'MfrStatus', displayName: "Status", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" },
        { name: 'PreparedBy', displayName: "Prepared By", visible: false }
    ];

    $scope.gridAllProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProposalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.Status = row.entity.MfrStatus;
        $scope.uiID = row.entity.MfrID;
        $scope.uiCode = row.entity.MfrNo;
        if (row.entity.PreparedBy != undefined) {
            $scope.DataSource = row.entity.MarketDataSource;
            $scope.Periods = row.entity.DataSourcePeriod;

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrMarketAnalysisDt",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    //$('#AllProposalModal').modal('show');
                    $scope.gridMfrMarketAnalysisDtlOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrDirectCompititorDtl",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    //$('#AllProposalModal').modal('show');
                    $scope.gridMfrDirectCompititorDtlOptions.data = response.data;
                }
                //else {
                //    toastr.warning("No Data Found!");
                //}
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrIndirectCompititorDtl",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    //$('#TSDProjectWiseVendorInfoModal').modal('show');
                    $scope.gridMfrIndirectCompititorDtlOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrLeadingBrandPriceDtl",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    //$('#TSDProjectWiseVendorInfoModal').modal('show');
                    $scope.gridMfrLeadingBrandPriceDtlOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
            $scope.btnSaveValue = "Update";
        }

        $('#AllProposalModal').modal('hide');
    }

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.MfrMstDb = {};
        $scope.MfrMstDb.MfrID = $scope.uiID;
        $scope.MfrMstDb.MfrNo = $scope.uiCode;
        $scope.MfrMstDb.Department = $scope.frmMFRMarketAnalysis.Department;
        $scope.MfrMstDb.ProposalNo = $scope.ProposalNo;

        $scope.MfrMstDb.MfrStatus = $scope.Status;
        $scope.MfrMstDb.MarketDataSource = $scope.DataSource;
        $scope.MfrMstDb.DataSourcePeriod = $scope.Periods;

        var mfrMarketAnalysisDtlDb = $scope.gridMfrMarketAnalysisDtlOptions.data;
        var mfrDirectCompititorDtlDb = $scope.gridMfrDirectCompititorDtlOptions.data;
        var mfrIndirectCompititorDtlDb = $scope.gridMfrIndirectCompititorDtlOptions.data;
        var mfrLeadingBrandPriceDtlDb = $scope.gridMfrLeadingBrandPriceDtlOptions.data;

        $http({
            method: "post",
            url: MyApp.rootPath + "MFRMarketAnalysis/InsertOrUpdateMFRMST",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: {
                MfrMstDb: $scope.MfrMstDb, MfrMarketAnalysisDtlDb: mfrMarketAnalysisDtlDb,
                MfrDirectCompititorDtlDb: mfrDirectCompititorDtlDb,
                MfrIndirectCompititorDtlDb: mfrIndirectCompititorDtlDb,
                MfrLeadingBrandPriceDtlDb: mfrLeadingBrandPriceDtlDb,
                formName: $scope.FormTitle,
                deptName: $scope.MenuName
            }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
                $scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        //alert($scope.EndDate);
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.Status = "";
        $scope.DataSource = "";
        $scope.Periods = "";
        $scope.gridMfrMarketAnalysisDtlOptions.data = [];
        $scope.gridMfrDirectCompititorDtlOptions.data = [];
        $scope.gridMfrIndirectCompititorDtlOptions.data = [];
        $scope.gridMfrLeadingBrandPriceDtlOptions.data = [];
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.MFRMarketAnalysisDate = $.datepicker.formatDate('dd/mm/yy', new Date());

        $scope.btnSaveValue = "Save";
    };
   
});