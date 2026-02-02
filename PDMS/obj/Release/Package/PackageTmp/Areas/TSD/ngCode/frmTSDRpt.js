app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.labelValue = "Proposal No";
    $scope.companyDtlsShow = false;
    $scope.ItemNameShow = false;
    var date = new Date();
    var firstDay = new Date(new Date().getFullYear(), 0, 1);
    firstDay = ('0' + firstDay.getDate()).slice(-2) + '/' + ('0' + (firstDay.getMonth() + 1)).slice(-2) + '/' + firstDay.getFullYear();
    var toDay = new Date();
    toDay = ('0' + toDay.getDate()).slice(-2) + '/' + ('0' + (toDay.getMonth() + 1)).slice(-2) + '/' + toDay.getFullYear();
    $scope.FromDate = firstDay;
    $scope.ToDate = toDay;


    $scope.ProposalClick = function () {
        $scope.ProposalNo = "";
        $scope.companyDtlsShow = false;
        $scope.ProjectNoShow = false;
        $scope.ProjectNoRequired = false;
        $scope.ProposalNoShow = true;
        $scope.ProposalNoRequired = true;
        $scope.RequisitionNoShow = false;
        $scope.RequisitionNoRequired = false;
        $scope.ItemRequired = false;
        $scope.ItemNameShow = false;
        $scope.RequisitionNoByProjNoShow = false;
        $scope.RequisitionNoByProjNoRequired = false;
    };
    $scope.ProjectClick = function () {
        $scope.ProjectNo = "";
        $scope.ProposalNoShow = false;
        $scope.ProjectNoShow = true;
        $scope.ProposalNoRequired = false;
        $scope.ProjectNoRequired = true;
        $scope.RequisionNoRequired = false;
        $scope.RequisitionNoShow = false;
        $scope.ItemRequired = false;
        $scope.companyDtlsShow = false;
        $scope.ItemNameShow = false;
        $scope.RequisitionNoByProjNoShow = false;
        $scope.RequisitionNoByProjNoRequired = false;
    };
    $scope.PendingFinalRequisitionReportClick = function () {
        $scope.ProjectNo = "";
        $scope.ProposalNoShow = false;
        $scope.ProposalNoRequired = false;
        $scope.ProjectNoRequired = true;
        $scope.ProjectNoShow = true;
        $scope.RequisitionNoRequired = false;
        $scope.RequisitionNoShow = false;
        $scope.companyDtlsShow = true;
        $scope.ItemNameShow = false;
        $scope.ItemRequired = false;
        $scope.RequisitionNoByProjNoShow = false;
        $scope.RequisitionNoByProjNoRequired = false;
    };
    $scope.QuotationDetailsClick = function () {
        $scope.RequisitionNo = "";
        $scope.ItemName = "";
        $scope.ItemTypeName = "";
        $scope.ProposalNoShow = false;
        $scope.ProposalNoRequired = false;
        $scope.ProjectNoRequired = false;
        $scope.ProjectNoShow = false;
        $scope.RequisitionNoRequired = true;
        $scope.RequisitionNoShow = true;
        $scope.companyDtlsShow = true;
        $scope.ItemNameShow = true;
        $scope.ItemRequired = true;
        $scope.RequisitionNoByProjNoShow = false;
        $scope.RequisitionNoByProjNoRequired = false;
    };

    $scope.FinalizeRequisitionClick = function () {
        $scope.RequisitionNo = "";
        $scope.ProposalNoShow = false;
        $scope.ProposalNoRequired = false;
        $scope.ProjectNoRequired = false;
        $scope.ProjectNoShow = false;
        $scope.RequisitionNoRequired = true;
        $scope.RequisitionNoShow = true;
        $scope.companyDtlsShow = true;
        $scope.ItemNameShow = false;
        $scope.ItemRequired = false;
        $scope.RequisitionNoByProjNoShow = false;
        $scope.RequisitionNoByProjNoRequired = false;
    };
    $scope.PurchaseOrderClick = function () {
        $scope.RequisitionNoByProjNo = "";
        $scope.ProjectNo = "";
        $scope.ProposalNoShow = false;
        $scope.ProposalNoRequired = false;
        $scope.ProjectNoRequired = true;
        $scope.ProjectNoShow = true;
        $scope.RequisitionNoRequired = false;
        $scope.RequisitionNoShow = false;
        $scope.companyDtlsShow = true;
        $scope.ItemNameShow = false;
        $scope.ItemRequired = false;
        $scope.RequisitionNoByProjNoShow = true;
        $scope.RequisitionNoByProjNoRequired = true;
    };

    $scope.Reset = function () {
        $('.btn-reset').each(function (i) {
            this.checked = false;
        });
        $scope.FromDate = firstDay;
        $scope.ToDate = toDay;
        $scope.ProjectNo = "";
        $scope.CompanyCode = "";
        $scope.CompUnitCode = "";
        $scope.ProposalNo = "";
        $scope.RequisitionNo = "";
        $scope.ItemName = "";
        $scope.ItemTypeName = "";
        $scope.RequisitionNoByProjNo = "";
        $scope.ProposalNoShow = false;
        $scope.ProjectNoRequired = true;
        $scope.ProjectNoShow = false;
        $scope.ProjectNoRequired = true;
        $scope.RequisitionNoShow = false;
        $scope.RequisitionNoRequired = true;
        $scope.companyDtlsShow = false;
        $scope.ItemNameShow = false;
        $scope.ItemRequired = true;
        $scope.RequisitionNoByProjNoShow = false;
        $scope.RequisitionNoByProjNoRequired = true;
        $scope.Reset();
    };

    $scope.GetCompanyList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CompanyInfo/GetCompanyList"
        }).then(function (response) {
            $scope.compListCombo = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    };
    $scope.GetCompanyList();

    $scope.GetUnitByCompany = function () {
        $scope.ProjectNo = "";
        $scope.ProposalNo = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionNoByProjNo = "";
        $scope.ItemName = "";
        $scope.ItemTypeName = "";
        $http({
            method: "POST",
            url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompany",
            data: { CompCode: $scope.CompanyCode }
        }).then(function (response) {
            $scope.unitListCombo = response.data;
            $scope.CompUnitCode = "";
            $scope.SelComUnitCode = "";
            $scope.SelComCode = $scope.CompanyCode;
        }, function () {
            alert("Error Loading Category");
        });
    };
    $scope.GetCompanyUnitCode = function () {
        $scope.ProjectNo = "";
        $scope.ProposalNo = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionNoByProjNo = "";
        $scope.ItemName = "";
        $scope.ItemTypeName = "";
        $scope.SelComUnitCode = $scope.CompUnitCode;
    };

    //added all
    $scope.GetReportData = function () {
        if ($scope.FromDate == "" || $scope.FromDate == undefined || $scope.ToDate == "" || $scope.ToDate == undefined) {
            toastr.warning("Please provide daterange!");
            return false;
        }
        $scope.ItemName = "";
        $scope.ItemTypeName = "";
        //var radioButton = $('input[name="ReportName"]:checked').val();
        if ($scope.ReportName == "Proposal Pending for TFR") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetAllProposalFromMFR",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $('#AllProposalModal').modal('show');
                    $scope.gridAllProposalOptions.data = response.data;
                    var newobj = { "ProposalNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL" };
                    $scope.gridAllProposalOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "TFR Details") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetApprovedTFRList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                if (response.data != "") {
                    $('#TFRApprovalModal').modal('show');
                    $scope.gridTFRApprovalOptions.data = response.data;
                    var newobj = { "ProposalNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "TherapeuticName": "ALL", "ApprovedStatus": "ALL", "TfrDate": "ALL" };
                    $scope.gridTFRApprovalOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "Project wise Item Details") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetPDInformList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#FDInformModal').modal('show');
                    $scope.gridFDInformListOptions.data = response.data;
                    var newobj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "InformedDate": "ALL" };
                    $scope.gridFDInformListOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "Department Wise Project Pending Activity") {
            toastr.warning("No Data Found!");
        }
        else if ($scope.ReportName == "Project Status") {
            toastr.warning("No Data Found!");
        }
        else if ($scope.ReportName == "Date Wise Launching Project List") {
            toastr.warning("No Data Found!");
        }
        else if ($scope.ReportName == "Pending Final Requisition Report") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetPendingFinalRequisitionList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#PendingFinalRequisitionModal').modal('show');
                    $scope.gridPendingFinalRequisitionOptions.data = response.data;
                    var newobj = { "ProjectNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "TherapeuticName": "ALL", "CompanyName": "ALL", "CompUnitName": "ALL" };
                    $scope.gridPendingFinalRequisitionOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "Quotation Details Report") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetQuotationDetailsList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $scope.modalTitles= "Quotation Details";
                    $('#QuotationDetailsModal').modal('show');
                    $scope.gridQuotationDetailsOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "Finalize Requisition") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetFinalizeRequisiitonList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#FinalizeRequisitionModal').modal('show');
                    $scope.gridFinalizeRequisitionOptions.data = response.data;
                    var newobj = { "RequisitionNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "TherapeuticName": "ALL", "CompanyName": "ALL", "CompUnitName": "ALL" };
                    $scope.gridFinalizeRequisitionOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "Comparative statement") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetComparativeStatementList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $scope.modalTitles = "Comparative Statement";
                    $('#QuotationDetailsModal').modal('show');
                    $scope.gridQuotationDetailsOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "Purchase Order") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetPurchaseOrderProjectList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#PurchaseOrderProjectListModal').modal('show');
                    $scope.gridPurchaseOrderProjectListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if ($scope.ReportName == "Requisition Wise Price Approval") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetRequisitionWisePriceApprProjectList",
                data: { FromDate: $scope.FromDate, ToDate: $scope.ToDate, CompanyCode: $scope.CompanyCode, CompanyUnitCode: $scope.CompUnitCode }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#PurchaseOrderProjectListModal').modal('show');
                    $scope.gridPurchaseOrderProjectListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else {
            toastr.warning("Please Select a Report Type!");
        }
    };
    $scope.GetRequisitionNoByProjNo = function () {
        if ($scope.ProjectNo == "" || $scope.ProjectNo == undefined) {
            toastr.warning("Please Fill Required field.");
            return false;
        }
        var reportName = $scope.ReportName;
        if (reportName == "Purchase Order") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetPurchaseOrderRequisitionNoByProjNoList",
                data: { ProjectNo: $scope.ProjectNo }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#PurchaseOrderRequisitionListModal').modal('show');
                    $scope.gridPurchaseOrderRequisitionListOptions.data = response.data;
                    var newobj = { "RequisitionNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "TherapeuticName": "ALL", "RequisitionDate": "ALL", "CompanyName": "ALL", "CompUnitName": "ALL" };
                    $scope.gridPurchaseOrderRequisitionListOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if (reportName == "Requisition Wise Price Approval") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetPriceApprovalRequisitionNoByProjNoList",
                data: { ProjectNo: $scope.ProjectNo }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#PurchaseOrderRequisitionListModal').modal('show');
                    $scope.gridPurchaseOrderRequisitionListOptions.data = response.data;
                    var newobj = { "RequisitionNo": "ALL", "GenericStrength": "ALL", "DosageName": "ALL", "TherapeuticName": "ALL", "RequisitionDate": "ALL", "CompanyName": "ALL", "CompUnitName": "ALL" };
                    $scope.gridPurchaseOrderRequisitionListOptions.data.unshift(newobj);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    };
    $scope.GetItemListByRequisitionNo = function () {
        var reportName = $scope.ReportName;
        if (reportName == "Quotation Details Report") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetItemListByRequisitionNo",
                data: { RequisitionNo: $scope.RequisitionNo }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#ItemInfoModal').modal('show');
                    $scope.gridItemInfoOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
        else if (reportName == "Comparative statement") {
            $http({
                method: "post",
                url: MyApp.rootPath + "TSDRpt/GetComparativeItemListByRequisitionNo",
                data: { RequisitionNo: $scope.RequisitionNo }
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#ItemInfoModal').modal('show');
                    $scope.gridItemInfoOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    };
    var columsItemList = [
        { name: 'RequisitionNo', displayName: "Requisition No", width: "250" },
        { name: 'ItemTypeCode', displayName: "Item Type Code", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type Name", width: "300" },
        { name: 'ItemName', displayName: "Item Name", width: "300" }
    ];
    $scope.gridItemInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columsItemList,
        rowTemplate: rowTemplateItemInfo()
    };
    function rowTemplateItemInfo() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickItemInfo(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickItemInfo = function (row) {
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $('#ItemInfoModalClose').click();
    };

    var columnAllProposalList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "250" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" }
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
        $scope.ProposalNo = row.entity.ProposalNo;
        $('#AllProposalModal').modal('hide');
    };

    var columnTFRApprovalList = [
        { name: 'TfrMstID', displayName: "TfrMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", visible: true, width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", visible: true, width: "230" },
        { name: 'DosageName', displayName: "Dosage Form", width: "130" },
        //{ name: 'TFRApprovalDate', displayName: "Entry Date", cellFilter: "FullDateTime", width: "10" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "200" },
        //{ name: 'CapabilityOfPlant', displayName: "Capability Of Plant", visible: true, width: "10%" },
        //{ name: 'CommentsOfTSD', displayName: "Comments Of TSD", visible: true, width: "10%" },
        //{ name: 'PreparedBy', displayName: "Prepared By", visible: true, width: "10%" },
        //{ name: 'PreparedDate', displayName: "Prepared Date", cellFilter: "FullDateTime", visible: true, width: "10%" },
        //{ name: 'Remarks', displayName: "Remarks", visible: false },
        //{ name: 'ApprovedStatus', displayName: "Approved Status", width: "200" },
        //{ name: 'ApprovedBy', displayName: "Approved By", visible: false },
        { name: 'TfrDate', displayName: "Tfr Date", cellFilter: "FullDateTime", width: "200" }
        //{ name: 'Status', displayName: "Supplier Name", width: "10%" }
    ];

    $scope.gridTFRApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnTFRApprovalList,
        rowTemplate: rowTFRApprovalTemplate()
    };

    function rowTFRApprovalTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickTFRApproval(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickTFRApproval = function (row) {
        $scope.ProposalNo = row.entity.ProposalNo;
        $('#TFRApprovalModal').modal('hide');
    };
    var columnFDList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "180" },
        { name: 'InformProjectItemMstID', visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "350" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'InformedDate', displayName: "Informed Date", cellFilter: "FullDateTime", width: "140" }
    ];

    $scope.gridFDInformListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnFDList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickCompSearch = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $('#FDInformModal').modal('hide');
    };
    //Pending Final Requisition Grid Declare

    var columnPendingFinalRequisition = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "100" },
        { name: 'CompanyName', displayName: "Company Name", width: "200" },
        { name: 'CompUnitName', displayName: "Company Unit", width: "140" }
    ];
    $scope.gridPendingFinalRequisitionOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnPendingFinalRequisition,
        rowTemplate: rowTemplatePendingFinalReq()
    };

    function rowTemplatePendingFinalReq() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickPendingFinalReq(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickPendingFinalReq = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $('#PendingFinalRequisitionModal').modal('hide');
    };

    var columnQuotationDetails = [
        { name: 'RequisitionNo', displayName: "Requisition No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "100" },
        { name: 'CompanyName', displayName: "CompanyName", width: "200" },
        { name: 'CompUnitName', displayName: "CompUnit Name", width: "140" }
    ];
    $scope.gridQuotationDetailsOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnQuotationDetails,
        rowTemplate: rowQuotationDetails()
    };
    function rowQuotationDetails() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickrowQuotationDetails(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickrowQuotationDetails = function (row) {
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $('#QuotationDetailsModalClose').click();
    };

    var columnFinalizeRequisition = [
        { name: 'RequisitionNo', displayName: "Requisition No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "100" },
        { name: 'CompanyName', displayName: "Company", width: "200" },
        { name: 'CompUnitName', displayName: "Company Unit", width: "140" }
    ];
    $scope.gridFinalizeRequisitionOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnFinalizeRequisition,
        rowTemplate: rowTemplateFinalizeReq()
    };

    function rowTemplateFinalizeReq() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickFinalizeReq(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickFinalizeReq = function (row) {
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $('#FinalizeRequisitionClose').click();
    };

    var columnPurchaseOrderProject = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "150" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "350" },
        { name: 'CompanyName', displayName: "Company", width: "200" },
        { name: 'CompUnitName', displayName: "Company Unit", width: "200" }
    ];
    $scope.gridPurchaseOrderProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnPurchaseOrderProject,
        rowTemplate: rowTemplatePurchaseOrderProjectNo()
    };

    function rowTemplatePurchaseOrderProjectNo() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickPurchaseOrderProjectNo(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickPurchaseOrderProjectNo = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.RequisitionNoByProjNo = "";
        $('#PurchaseOrderProjectListClose').click();
    };
    var columnPurchaseOrderRequisitionList = [
        { name: 'RequisitionNo', displayName: "Requisition No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "100" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'CompanyName', displayName: "Company", width: "200" },
        { name: 'CompUnitName', displayName: "Company Unit", width: "140" }
    ];
    $scope.gridPurchaseOrderRequisitionListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnPurchaseOrderRequisitionList,
        rowTemplate: rowTemplatePurchaseOrderRequisitionNo()
    };

    function rowTemplatePurchaseOrderRequisitionNo() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickPurchaseOrderRequisitionNo(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickPurchaseOrderRequisitionNo = function (row) {
        $scope.RequisitionNoByProjNo = row.entity.RequisitionNo;
        $('#PurchaseOrderRequisitionListClose').click();
    };

    var columnRptlist = [
        { name: 'ID', visible: false },
        { name: 'ReportName', displayName: "Select Report" },
        { name: 'RptCode', visible: false }
    ];

    $scope.gridReportOptions = {
        enableFiltering: true,
        enableColumnResizing: true,
        columnDefs: columnRptlist,
        rowTemplate: rowRptTemplate()
    };

    $scope.rowDblClick = function (row) {
        //alert("Report Code: " + row.entity.RptCode);
        $scope.ReportName = row.entity.RptCode;
        $scope.ParameterFieldOperation();
    };
    $scope.ParameterFieldOperation = function () {
        if ($scope.ReportName == "Proposal Pending for TFR") {
            $scope.ProposalClick();
        }
        else if ($scope.ReportName == "TFR Details") {
            $scope.ProposalClick();
        }
        else if ($scope.ReportName == "Project wise Item Details") {
            $scope.ProjectClick();
        }
        else if ($scope.ReportName == "Department Wise Project Pending Activity") {
            alert("Report Not Initiated");
        }
        else if ($scope.ReportName == "Project Status") {
            alert("Report Not Initiated");
        }
        else if ($scope.ReportName == "Date Wise Launching Project List") {
            alert("Report Not Initiated");
        }
        else if ($scope.ReportName == "Pending Final Requisition Report") {
            $scope.PendingFinalRequisitionReportClick();
        }
        else if ($scope.ReportName == "Quotation Details Report") {
            $scope.QuotationDetailsClick();
        }
        else if ($scope.ReportName == "Finalize Requisition") {
            $scope.FinalizeRequisitionClick();
        }
        else if ($scope.ReportName == "Comparative statement") {
            $scope.QuotationDetailsClick();
        }
        else if ($scope.ReportName == "Purchase Order") {
            $scope.PurchaseOrderClick();
        }
        else if ($scope.ReportName == "Requisition Wise Price Approval") {
            $scope.PurchaseOrderClick();
        }
        else if ($scope.ReportName == "Comparative statement") {
            $scope.PurchaseOrderClick();
        }
    };

    function rowRptTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClick(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div>' +
            '</div>';
    }

    $scope.GetReportsByForm = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "RPTConf/GetReportByFormRole",
            data: { frmName: "frmTSDRpt" }
        }).then(function (response) {
            $scope.gridReportOptions.data = response.data;
        }, function () {
            alert("Error Loading Category");
        });
    }

    $scope.GetReportsByForm();
});