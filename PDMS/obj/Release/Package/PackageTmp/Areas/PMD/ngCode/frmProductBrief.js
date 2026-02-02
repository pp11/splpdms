app.controller("myCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(54);
    $timeout(function () {
        $scope.EventPerm($scope.frmProductBrief.Department == "PMD" ? 54 : $scope.frmProductBrief.Department == "IMD" ? 212 : 0);
    }, 10);
    $scope.isDisable = false;
    $scope.btnSaveValue = "Save";

    $http({
        method: "GET",
        url: MyApp.rootPath + "DosageFormInfo/GetActiveDosageFormList"
    }).then(function (response) {
        $scope.DosageForms = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProductBrief/GetProjectList",
            params: { department: $scope.frmProductBrief.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#ProjectListModal').modal('show');
                $scope.gridProjectListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    var columnProjectList = [

        { name: 'ProposalNo', displayName: "Proposal No", width: "180" },
        //{ name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "180" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "300" },
        { name: 'DosageName', displayName: "Dosage Form", width: "120" },
        { name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" }
    ];

    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $('#ProjectListModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.SaveDb = {};

        $scope.SaveDb.ProductBriefID = $scope.uiID;
        $scope.SaveDb.Department = $scope.frmProductBrief.Department;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.ProposedBrandName = $scope.ProposedBrandName;

        $scope.SaveDb.DosageFormCode = $scope.frmProductBrief.DosageFormCode;
        $scope.SaveDb.ShapeSize = $scope.ShapeSize;
        $scope.SaveDb.ColorProdDescription = $scope.ColorProdDescription;
        $scope.SaveDb.Flavour = $scope.Flavour;
        $scope.SaveDb.OtherProdDescription = $scope.OtherProdDescription;

        $scope.SaveDb.FormPrimaryPkg = $scope.FormPrimaryPkg;
        $scope.SaveDb.Material = $scope.Material;
        $scope.SaveDb.Type = $scope.Type;
        $scope.SaveDb.SizeVolumn = $scope.SizeVolumn;
        $scope.SaveDb.Caps = $scope.Caps;
        $scope.SaveDb.ColorContainer = $scope.ColorContainer;
        $scope.SaveDb.Printing = $scope.Printing;
        $scope.SaveDb.AdditionalItem = $scope.AdditionalItem;
        $scope.SaveDb.OtherContainer = $scope.OtherContainer;
        $scope.SaveDb.Lebel = $scope.Lebel;
        $scope.SaveDb.OtherPriPackaging = $scope.OtherPriPackaging;

        $scope.SaveDb.InnerCarton = $scope.InnerCarton;
        $scope.SaveDb.InsertDS = $scope.InsertDS;
        $scope.SaveDb.Leaflet = $scope.Leaflet;
        $scope.SaveDb.OuterCarton = $scope.OuterCarton;
        $scope.SaveDb.OtherSecPackaging = $scope.OtherSecPackaging;
        $scope.SaveDb.AdditionalItemSecPackaging = $scope.AdditionalItemSecPackaging;

        $http({
            method: "POST",
            url: MyApp.rootPath + "ProductBrief/InsertOrUpdateProductBrief",
            data: { mst: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.btnSaveValue = "Update";
            } else {
                toastr.error("Failed!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.ProposalDate = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.frmProductBrief.DosageFormCode = "";
        $scope.ProjectNo = "";
        $scope.ProposedBrandName = "";
        $scope.DosageFormCode = "";
        $scope.ShapeSize = "";
        $scope.ColorProdDescription = "";
        $scope.Flavour = "";
        $scope.OtherProdDescription = "";
        $scope.FormPrimaryPkg = "";
        $scope.Material = "";
        $scope.Type = "";
        $scope.SizeVolumn = "";
        $scope.Caps = "";
        $scope.ColorContainer = "";
        $scope.Printing = "";
        $scope.AdditionalItem = "";
        $scope.OtherContainer = "";
        $scope.Lebel = "";
        $scope.OtherPriPackaging = "";
        $scope.InnerCarton = "";
        $scope.InsertDS = "";
        $scope.Leaflet = "";
        $scope.OuterCarton = "";
        $scope.OtherSecPackaging = "";
        $scope.AdditionalItemSecPackaging = "";
        $scope.isDisable = false;
        $scope.btnSaveValue = "Save";
    }

    $scope.GetProjectBriefList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProductBrief/GetProjectBriefList",
            params: { department: $scope.frmProductBrief.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#ProjectBriefListModal').modal('show');
                $scope.gridProjectBriefListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function (response) {
            toastr.warning("Error Occurred!");
        });
    }

    var columnProjectBriefList = [
        { name: 'ProductBriefID', visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        //{ name: 'ProposalID', displayName: "ProposalID", visible: false },

        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        //{ name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'AdditionalItem', displayName: "AdditionalItem", visible: false },
        { name: 'Caps', displayName: "Caps", visible: false },
        { name: 'ColorContainer', displayName: "ColorContainer", visible: false },
        { name: 'ColorProdDescription', displayName: "ColorProdDescription", visible: false },
        { name: 'DosageFormCode', displayName: "DosageFormCode", visible: false },
        { name: 'Flavour', displayName: "Flavour", visible: false },
        { name: 'FormPrimaryPkg', displayName: "FormPrimaryPkg", visible: false },
        { name: 'InnerCarton', displayName: "InnerCarton", visible: false },
        { name: 'InsertDS', displayName: "InsertDS", visible: false },
        { name: 'Leaflet', displayName: "Leaflet", visible: false },
        { name: 'Lebel', displayName: "Lebel", visible: false },
        { name: 'Material', displayName: "Material", visible: false },
        { name: 'OtherContainer', displayName: "OtherContainer", visible: false },
        { name: 'OtherPriPackaging', displayName: "OtherPriPackaging", visible: false },
        { name: 'OtherProdDescription', displayName: "OtherProdDescription", visible: false },
        { name: 'OtherSecPackaging', displayName: "OtherSecPackaging", visible: false },
        { name: 'OuterCarton', displayName: "OuterCarton", visible: false },
        { name: 'Printing', displayName: "Printing", visible: false },
        { name: 'ProductBriefApprovals', displayName: "ProductBriefApprovals", visible: false },
        { name: 'ProposedBrandName', displayName: "ProposedBrandName", visible: false },
        { name: 'ShapeSize', displayName: "ShapeSize", visible: false },
        { name: 'SizeVolumn', displayName: "SizeVolumn", visible: false },
        { name: 'ApprovalStatus', displayName: "ApprovalStatus", visible: false },
        { name: 'ApprovalDate', displayName: "ApprovalDate", cellFilter: "FullDateTime", visible: false },
        { name: 'AdditionalItemSecPackaging', displayName: "AdditionalItemSecPackaging", visible: false },
        { name: 'Type', displayName: "Type", visible: false }
    ];

    $scope.gridProjectBriefListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProjectBriefList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblSearchClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblSearchClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProductBriefID;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ProposalDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.frmProductBrief.DosageFormCode = row.entity.DosageFormCode;
        $scope.AdditionalItem = row.entity.AdditionalItem;
        $scope.Caps = row.entity.Caps;
        $scope.ColorContainer = row.entity.ColorContainer;
        $scope.ColorProdDescription = row.entity.ColorProdDescription;
        $scope.Flavour = row.entity.Flavour;
        $scope.FormPrimaryPkg = row.entity.FormPrimaryPkg;
        $scope.InnerCarton = row.entity.InnerCarton;
        $scope.InsertDS = row.entity.InsertDS;
        $scope.Leaflet = row.entity.Leaflet;
        $scope.Lebel = row.entity.Lebel;
        $scope.Material = row.entity.Material;
        $scope.OtherContainer = row.entity.OtherContainer;
        $scope.OtherPriPackaging = row.entity.OtherPriPackaging;
        $scope.OtherProdDescription = row.entity.OtherProdDescription;
        $scope.OtherSecPackaging = row.entity.OtherSecPackaging;
        $scope.AdditionalItemSecPackaging = row.entity.AdditionalItemSecPackaging;
        $scope.OuterCarton = row.entity.OuterCarton;
        $scope.Printing = row.entity.Printing;
        $scope.ProductBriefApprovals = row.entity.ProductBriefApprovals;
        $scope.ProposedBrandName = row.entity.ProposedBrandName;
        $scope.ShapeSize = row.entity.ShapeSize;
        $scope.SizeVolumn = row.entity.SizeVolumn;
        $scope.Type = row.entity.Type;
        if (row.entity.ApprovalStatus === "" || row.entity.ApprovalStatus === undefined || row.entity.ApprovalStatus === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }

        $('#ProjectBriefListModal').modal('hide');
    };
});