app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(3);
    $scope.btnSaveValue = "Save";

    $scope.GetProposalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProposalUnitSelection/GetProposalListForTSD"
        }).then(function (response) {
            debugger
            if (response.data.length > 0) {
                $('#ProposalInfoModal').modal('show');
                $scope.gridProposalInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.GetProposalUnitList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProposalUnitSelection/GetProposalUnitList"
        }).then(function (response) {
            debugger
            if (response.data.length > 0) {
                $('#ProposalUnitModal').modal('show');
                $scope.gridProposalUnitOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.GetProposalUnitDetailList = function (UnitSelectMstID) {
        $http({
            method: "POST",
            url: MyApp.rootPath + "ProposalUnitSelection/GetProposalUnitDetailList",
            data: { unitselectMst: UnitSelectMstID }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#ProposalUnitModal').modal('show');
                $scope.gridCompanyUnitOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnNewProposalApprovbySupervisorList = [
        { name: 'Department', displayName: "Department", width: "80"},
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'NatureOfProduct', displayName: "NatureOfProduct", visible: false },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "180" },

        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },

        { name: 'RouteOfAdministration', displayName: "RouteOfAdministration", visible: false },
        { name: 'RouteOfAdminName', displayName: "Route Of Admin Name", visible: false },
        { name: 'ModeOfPackaging', displayName: "ModeOfPackaging", visible: false },
        { name: 'PackagingName', displayName: "Packaging Name", visible: false },
        { name: 'TentativePriceRange', displayName: "TentativePriceRange", visible: false },
        { name: 'Reference', displayName: "Reference", visible: false },
        { name: 'UnitSalesMonth', displayName: "UnitSalesMonth", visible: false },
        { name: 'UnitSalesYear', displayName: "UnitSalesYear", visible: false },

        { name: 'ValueSalesYear', displayName: "ValueSalesYear", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'CheckedStatus', displayName: "CheckedStatus", visible: false },
        { name: 'CheckedDate', displayName: "CheckedDate", cellFilter: "FullDateTime", visible: false },
        { name: 'CheckedByComments', displayName: "CheckedByComments", visible: false }
    ];

    $scope.gridProposalInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProposalApprovbySupervisorList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Department = row.entity.Department;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.PackSize = row.entity.PackSizeName;
        $scope.RouteOfAdministration = row.entity.RouteOfAdministration;
        $scope.Packaging = row.entity.PackagingName;

        $scope.TentativePriceRange = row.entity.TentativePriceRange;
        $scope.Reference = row.entity.Reference;
        $scope.UnitSalesMonth = row.entity.UnitSalesMonth;

        $scope.UnitSalesYear = row.entity.UnitSalesYear;
        $scope.ValueSalesYear = row.entity.ValueSalesYear;
        $scope.Remarks = row.entity.Remarks;
        $scope.ApprovalStatusbyCoordinator = row.entity.ApprovedStatus;
        $scope.ApprovalDatebyCoordinator = $filter('FullDateTime')(row.entity.ApprovedDate);
        $scope.Comments = row.entity.ApprovedByComments;
        $scope.CompanyInfo();
        $('#ProposalInfoModal').modal('hide');
    };

    $scope.CompanyInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CompanyInfo/GetActiveCompanyInfoList"
        }).then(function (response) {
            $scope.Companies = response.data;
        },
            function () {
                toastr.warning("Error Occurred!");
            });
    };
    $http({
        method: "GET",
        url: MyApp.rootPath + "ProposalUnitSelection/GetProposalListForTSD"
    }).then(function (response) {
        //$scope.Proposals = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetUnitByCompany = function () {
        $scope.frmProposalUnitSelection.UnitCode = undefined;
        $http({
            method: "POST",
            url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompany",
            data: { CompCode: $scope.frmProposalUnitSelection.CompanyCode.CompanyCode }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.Units = response.data;
            } else {
                $scope.Units = [];
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    $scope.AddtoGrid = function () {
        var count = 0;
        for (var i = 0; i < $scope.gridCompanyUnitOptions.data.length; i++) {
            if ($scope.gridCompanyUnitOptions.data[i].CompUnitCode === $scope.frmProposalUnitSelection.UnitCode.CompUnitCode) {
                count++;
            }
        }
        if (count === 0) {
            $scope.gridCompanyUnitOptions.data.push({
                CompUnitCode: $scope.frmProposalUnitSelection.UnitCode.CompUnitCode,
                CompUnitName: $scope.frmProposalUnitSelection.UnitCode.CompUnitName,
                CompanyName: $scope.frmProposalUnitSelection.CompanyCode.CompanyName,
                CompanyCode: $scope.frmProposalUnitSelection.CompanyCode.CompanyCode
            });
        } else {
            toastr.warning("Duplicate Unit", { timeOut: 2000 });
        }
    }

    $scope.RemovefromGrid = function (row) {
        if (row.entity.UnitSelectDtlID != undefined) {
            $http({
                method: "POST",
                url: MyApp.rootPath + "ProposalUnitSelection/DeleteUnitDetails",
                params: { unitSelectDtlID: row.entity.UnitSelectDtlID }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                } else {
                    toastr.error("Failed!");
                }
            });
        }

        var index = $scope.gridCompanyUnitOptions.data.indexOf(row.entity);
        $scope.gridCompanyUnitOptions.data.splice(index, 1);
    };

    $scope.GetUnitList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "CompUnitInfo/GetCompUnitInfoActiveList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#CompUnitInfoModal').modal('toggle');
                $scope.gridCompanyUnitOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    var columnUnitList = [
        //{ name: 'CompUnitID', displayName: "ID", visible: false },
        { name: 'UnitSelectDtlID', visible: false },
        { name: 'UnitSelectMstID', visible: false },
        { name: 'CompanyCode', displayName: "Company Code", visible: false },
        { name: 'CompanyName', displayName: "Company Name", width: 400 },
        { name: 'CompUnitCode', displayName: "Unit Code", visible: false },
        { name: 'CompUnitName', displayName: "Unit Name", width: 400 },
        //{
        //    name: 'Action ', enableFiltering: false, enableSorting: false, width: "10%",
        //    cellTemplate: '<button style="width:100%;" class="btn btn-success" ng-click="grid.appScope.RemovefromGrid(row)">Remove</button>'
        //}
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: 250,
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.RemovefromGrid(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
        //{ name: 'Status', displayName: "Status", width: 100 }
    ];

    $scope.gridCompanyUnitOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnUnitList
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.ProposalDate = "";
        $scope.NewProposalApprovbyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.NatureOfProduct = "";
        $scope.TherapeuticClass = "";

        $scope.GenericStrength = "";
        $scope.Indication = "";
        $scope.DosageForm = "";

        $scope.PackSize = "";
        $scope.RouteOfAdministration = "";
        $scope.Packaging = "";

        $scope.TentativePriceRange = "";
        $scope.Reference = "";
        $scope.UnitSalesMonth = "";

        $scope.UnitSalesYear = "";
        $scope.ValueSalesYear = "";
        $scope.Remarks = "";
        $scope.Comments = "";
        $scope.gridCompanyUnitOptions.data = [];
        $scope.frmProposalUnitSelection.UnitCode = "";
        $scope.frmProposalUnitSelection.CompanyCode = "";
        $scope.RemarksProposalUnitSelect = "";
        $scope.Companies = [];
        $scope.Units = [];
        $scope.btnSaveValue = "Save";
    };

    var proposalUnitColumnList = [
        { name: 'UnitSelectMstID', displayName: "UnitSelectMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'NatureOfProduct', displayName: "NatureOfProduct", visible: false },
        { name: 'ProductNatureName', displayName: "Product Nature Name", visible: false },
        { name: 'TherapeuticClass', displayName: "TherapeuticClass", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "200" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "180" },

        { name: 'DosageForm', displayName: "DosageForm", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'Indication', displayName: "Indication", width: "200" },
        { name: 'PackSize', displayName: "PackSize", visible: false },
        { name: 'PackSizeName', displayName: "Pack Size", width: "100" },
        { name: 'RemarksProposalUnitSelect', displayName: "Remarks", width: "100" },

        { name: 'RouteOfAdministration', displayName: "RouteOfAdministration", visible: false },
        { name: 'RouteOfAdminName', displayName: "Route Of Admin Name", visible: false },
        { name: 'ModeOfPackaging', displayName: "ModeOfPackaging", visible: false },
        { name: 'PackagingName', displayName: "Packaging Name", visible: false },
        { name: 'TentativePriceRange', displayName: "TentativePriceRange", visible: false },
        { name: 'Reference', displayName: "Reference", visible: false },
        { name: 'UnitSalesMonth', displayName: "UnitSalesMonth", visible: false },
        { name: 'UnitSalesYear', displayName: "UnitSalesYear", visible: false },

        { name: 'ValueSalesYear', displayName: "ValueSalesYear", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false },
        { name: 'CheckedStatus', displayName: "CheckedStatus", visible: false },
        { name: 'CheckedDate', displayName: "CheckedDate", cellFilter: "FullDateTime", visible: false },
        { name: 'CheckedByComments', displayName: "CheckedByComments", visible: false }
    ];
    $scope.gridProposalUnitOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: proposalUnitColumnList,
        rowTemplate: rowTemplateSearch()
    };
    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.UnitSelectMstID;
        $scope.uiCode = row.entity.UnitSelectMstID;
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.PackSize = row.entity.PackSizeName;
        $scope.RouteOfAdministration = row.entity.RouteOfAdminName;
        $scope.Packaging = row.entity.PackagingName;

        $scope.TentativePriceRange = row.entity.TentativePriceRange;
        $scope.Reference = row.entity.Reference;
        $scope.UnitSalesMonth = row.entity.UnitSalesMonth;

        $scope.UnitSalesYear = row.entity.UnitSalesYear;
        $scope.ValueSalesYear = row.entity.ValueSalesYear;
        $scope.Remarks = row.entity.Remarks;
        $scope.ApprovalStatusbyCoordinator = row.entity.ApprovedStatus;
        $scope.ApprovalDatebyCoordinator = $filter('FullDateTime')(row.entity.ApprovedDate);
        $scope.Comments = row.entity.CheckedByComments;
        $scope.RemarksProposalUnitSelect = row.entity.RemarksProposalUnitSelect;
        
        $scope.GetProposalUnitDetailList(row.entity.UnitSelectMstID);
        $scope.btnSaveValue = "Update";
        $scope.CompanyInfo();
        $('#ProposalUnitModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};
        $scope.SaveDb.UnitSelectMstID = $scope.uiID;
        $scope.SaveDb.ProposalNo = $scope.ProposalNo;
        $scope.SaveDb.Remarks = $scope.RemarksProposalUnitSelect;
        
        var fromTitle = $scope.FormTitle;
        var menuHeadName = $scope.MenuName;

        var proposalUnitSelectionDtl = $scope.gridCompanyUnitOptions.data;

        if (proposalUnitSelectionDtl.length === 0) {
            toastr.error("Enter Unit Data!");
            return;
        }

        $http({
            method: "post",
            url: MyApp.rootPath + "ProposalUnitSelection/InsertOrUpdateProposalUnit",
            datatype: "json",
            data: { proposalUnitSelectionMst: $scope.SaveDb, proposalUnitSelectionDtl: proposalUnitSelectionDtl, formName: fromTitle, deptName: menuHeadName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
            } else {
                toastr.error("Failed!");
            }
        });
    };
});