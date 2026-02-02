//var userID = '@Session["empName"]';

app.controller("NewProductProposalApprovalCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(48);
    $timeout(function () {
        $scope.EventPerm($scope.frmNewProductProposalApproval.Department == "PMD" ? 48 : $scope.frmNewProductProposalApproval.Department == "IMD" ? 207 : 0);
    }, 10);
    $scope.btnSaveValue = "Save";
    $scope.Date = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.ApprovalDatebyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());

    //$scope.EmployeeName = userID;
    //$http({
    //    method: "GET",
    //    url: MyApp.rootPath + "DepartmentInfo/GetActiveDepartmentInfoList"
    //}).then(function (response) {
    //    $scope.Departments = response.data;
    //}, function () {
    //    toastr.warning("Error Occurred!");
    //});

    $scope.GetExistingProjectApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposalApproval/GetExistingProjectApprovalList"
        }).then(function (response) {
            if (response.data != "") {
                $('#ExistingProjectApprovalModal').modal('show');
                $scope.gridExistingProjectApprovalListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }
    $scope.GetNewProductProposalApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposalApproval/GetNewProductProposalApprovalList",
            params: { department: $scope.frmNewProductProposalApproval.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#NewProductProposalApprovalModal').modal('show');
                $scope.gridNewProductProposalApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    $scope.GetUnitByCompanyProposalNo = function () {
        $scope.CompanyUnit = $scope.frmNewProductProposalApproval.Company.CompUnitName;
        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompanyProposalNo",
        //    data: { CompanyCode: $scope.frmNewProductProposalApproval.Company.CompanyCode, ProposalNo: $scope.ProposalNo }
        //}).then(function (response) {
        //    if (response.data != "") {
        //        $scope.CompanyUnits  = response.data;
        //    } else {
        //        $scope.CompanyUnits  = [];
        //        toastr.warning("No Data Found!");
        //    }
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});
    };

    var columnNewProductProposalApprovalList = [

        { name: 'ProposalApprovalMstID', displayName: "ProposalApprovalMstID", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'ProjectNo', displayName: "Project No", width: "90" },
        //{ name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "300" },
        { name: 'MfrStatus', displayName: "Mfr Status", visible: false },

        { name: 'Indication', displayName: "Indication", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'Username', displayName: "Username", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", visible: false }

    ];

    $scope.gridNewProductProposalApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProductProposalApprovalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalApprovalMstID;
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        //$scope.uiCode = row.entity.ProposalNo;
        // $scope.NewProposalDateApprovbyCoordinator = $filter('FullDateTime')(row.entity.ProposalDate);
        //$scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.MfrStatus = row.entity.MfrStatus;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.InitiatedBy = row.entity.Username;
        $scope.InitiatedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $http({
            method: "POST",
            url: MyApp.rootPath + "CompanyInfo/GetActiveCompanyInfoByProposalNo",
            data: { ProposalNo: $scope.ProposalNo }
        }).then(function (response) {
            //$scope.Companies = response.data;
            $scope.Company = response.data[0].CompanyName;
            $scope.CompanyUnit = response.data[0].CompUnitName;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "CompUnitInfo/GetActiveCompUnitInfoByProposalNo",
        //    data: { ProposalNo: $scope.ProposalNo }
        //}).then(function (response) {
        //    $scope.CompanyUnits = response.data;
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $('#NewProductProposalApprovalModal').modal('hide');
    };

    var columnExistingProjectApprovalList = [

        { name: 'ProposalApprovalMstID', displayName: "ProposalApprovalMstID", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'ProjectNo', displayName: "Project No", width: "90" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'MfrStatus', displayName: "Mfr Status", visible: false },

        { name: 'Indication', displayName: "Indication", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'Username', displayName: "Username", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", visible: false },
        { name: 'CompanyCode', displayName: "CompanyCode", visible: false },
        { name: 'CompanyName', displayName: "CompanyName", visible: false },
        { name: 'CompUnitCode', displayName: "CompUnitCode", visible: false },
        { name: 'CompUnitName', displayName: "CompUnitName", visible: false },

        { name: 'ApprovalStatus', displayName: "Approval Status", width: "150" },
        { name: 'RecommedDate', displayName: "RecommedDate", cellFilter: "FullDateTime", visible: false },
        { name: 'Comments', displayName: "Comments", visible: false }

    ];

    $scope.gridExistingProjectApprovalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnExistingProjectApprovalList,
        rowTemplate: rowTemplateExist()
    };

    function rowTemplateExist() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickExist(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickExist = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalApprovalMstID;
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        // $scope.NewProposalDateApprovbyCoordinator = $filter('FullDateTime')(row.entity.ProposalDate);
        //$scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.MfrStatus = row.entity.MfrStatus;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.InitiatedBy = row.entity.Username;
        $scope.InitiatedDate = $filter('FullDateTime')(row.entity.ProposalDate);
        $scope.Company = row.entity.CompanyName;
        $scope.CompanyUnit = row.entity.CompUnitName;
        //$scope.frmNewProductProposalApproval.Company = row.entity;
        $scope.CompanyUnit = row.entity.CompUnitName;

        $scope.ApprovalStatus = row.entity.ApprovalStatus;

        $scope.RecommedDate = $filter('FullDateTime')(row.entity.RecommedDate);

        $scope.Comments = row.entity.Comments;

        $('#ExistingProjectApprovalModal').modal('hide');
    };

    $scope.SaveData = function () {
        //$scope.projectApprovalMst = {};
        //$scope.projectApprovalMst.ProposalApprovalMstID = $scope.uiID;
        //$scope.projectApprovalMst.ProposalNo = $scope.ProposalNo;
        //$scope.projectApprovalMst.ProjectNo = $scope.ProjectNo;
        //$scope.projectApprovalMst.CompanyCode = $scope.frmNewProductProposalApproval.Company.CompanyCode;
        //$scope.projectApprovalMst.CompUnitCode = $scope.frmNewProductProposalApproval.Company.CompUnitCode;

        // alert($scope.FormTitle);

        $scope.projectApprovalDtl = {};
        $scope.projectApprovalDtl.Department = $scope.frmNewProductProposalApproval.Department;
        $scope.projectApprovalDtl.ApprovalStatus = $scope.ApprovalStatus;
        $scope.projectApprovalDtl.Comments = $scope.Comments;
        $scope.projectApprovalDtl.ProposalNo = $scope.ProposalNo;
        $scope.projectApprovalDtl.ProposalApprovalMstID = $scope.uiID;

        $http({
            method: "post",
            url: MyApp.rootPath + "NewProductProposalApproval/InsertOrUpdateProductProposalApproval",
            datatype: "json",
            data: { projectApprovalDtl: $scope.projectApprovalDtl, formName: $scope.FormTitle, deptName: $scope.MenuName, projectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.ProjectNo=response.data.Code;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.ProjectNo = "";
        $scope.Date = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.InitiatedDate = "";
        $scope.frmNewProductProposalApproval.Company = undefined;
        $scope.CompanyUnit = "";
        $scope.TherapeuticClass = "";
        $scope.Indication = "";

        $scope.GenericStrength = "";
        $scope.InitiatedBy = "";

        $scope.DosageForm = "";
        $scope.Company = "";

        //$scope.TentativePriceRange = "";
        //$scope.Reference = "";
        //$scope.UnitSalesMonth = "";

        // $scope.UnitSalesYear = "";
        // $scope.ValueSalesYear = "";
        // $scope.Remarks = "";
        $scope.Comments = "";
        $scope.ApprovalStatus = '';
        //$scope.gridReferenceProductOptions.data = [];
        //$scope.gridExistingProductOptions.data = [];
    };
});