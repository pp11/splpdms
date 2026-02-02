app.controller("ProposalApprovalUnitSelectionCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(60);
    $timeout(function () {
        $scope.EventPerm($scope.frmProposalApprovalUnitSelection.Department == "PMD" ? 60 : $scope.frmProposalApprovalUnitSelection.Department == "IMD" ? 215 : 0);
    }, 10);

    $scope.btnSaveValue = "Save";
    // $scope.Date = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.InitiatedDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    $scope.GetExistingProjectApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProposalApprovalUnitSelection/GetExistingProjectApprovalList",
            params: { department: $scope.frmProposalApprovalUnitSelection.Department }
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
    $scope.GetProposalApprovalUnitSelectionList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ProposalApprovalUnitSelection/GetNewProductProposalApprovalList",
            params: { department: $scope.frmProposalApprovalUnitSelection.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#ProposalApprovalUnitSelectionModal').modal('show');
                $scope.gridProposalApprovalUnitSelectionOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    $scope.GetUnitByCompanyProposalNo = function () {
        $scope.CompanyUnit = $scope.frmProposalApprovalUnitSelection.Company.CompUnitName;
        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompanyProposalNo",
        //    data: { CompanyCode: $scope.frmProposalApprovalUnitSelection.Company.CompanyCode, ProposalNo: $scope.ProposalNo }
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

    var columnProposalApprovalUnitSelectionList = [

        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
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

    $scope.gridProposalApprovalUnitSelectionOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnProposalApprovalUnitSelectionList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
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
            $scope.Companies = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });


        $('#ProposalApprovalUnitSelectionModal').modal('hide');
    };

    var columnExistingProjectApprovalList = [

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
        { name: 'SelectionComments', displayName: "Comments", visible: false },

        { name: 'ApprovalStatus', displayName: "ApprovalStatus", visible: false },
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
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.MfrStatus = row.entity.MfrStatus;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.SelectionComments = row.entity.SelectionComments;
        $scope.InitiatedBy = row.entity.Username;
        $scope.InitiatedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $scope.frmProposalApprovalUnitSelection.Company = row.entity;
        $scope.CompanyUnit = row.entity.CompUnitName;

        $scope.ApprovalStatus = row.entity.ApprovalStatus;
        $scope.RecommedDate = $filter('FullDateTime')(row.entity.RecommedDate);
        $scope.Comments = row.entity.Comments;

        $http({
            method: "POST",
            url: MyApp.rootPath + "CompanyInfo/GetActiveCompanyInfoByProposalNo",
            data: { ProposalNo: $scope.ProposalNo }
        }).then(function (response) {
            $scope.Companies = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });
        $('#ExistingProjectApprovalModal').modal('hide');
    };

    $scope.SaveData = function () {
        $scope.projectApprovalMst = {};
        $scope.projectApprovalMst.ProposalApprovalMstID = $scope.uiID;
        $scope.projectApprovalMst.Department = $scope.frmProposalApprovalUnitSelection.Department;
        $scope.projectApprovalMst.ProposalNo = $scope.ProposalNo;
        $scope.projectApprovalMst.ProjectNo = $scope.ProjectNo;
        $scope.projectApprovalMst.SelectionComments = $scope.SelectionComments;
        $scope.projectApprovalMst.CompanyCode = $scope.frmProposalApprovalUnitSelection.Company.CompanyCode;
        $scope.projectApprovalMst.CompUnitCode = $scope.frmProposalApprovalUnitSelection.Company.CompUnitCode;

        $http({
            method: "post",
            url: MyApp.rootPath + "ProposalApprovalUnitSelection/InsertOrUpdateProductProposalApproval",
            datatype: "json",
            data: { projectApprovalMst: $scope.projectApprovalMst, projectApprovalDtl: $scope.projectApprovalDtl, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                $scope.ProjectNo = response.data.Code;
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
        //$scope.Date = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.InitiatedDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.frmProposalApprovalUnitSelection.Company = undefined;
        $scope.CompanyUnit = "";
        $scope.TherapeuticClass = "";
        $scope.Indication = "";
        $scope.SelectionComments = "";

        $scope.GenericStrength = "";
        $scope.InitiatedBy = "";

        $scope.DosageForm = "";
    };
});