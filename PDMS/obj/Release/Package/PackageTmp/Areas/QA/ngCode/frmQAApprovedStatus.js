app.controller("myCtrl",
    function ($scope, $http, $filter) {
        $scope.ApprovedDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.EventPerm(119);
        $scope.btnSaveValue = "Save";

        //*****************************Loading Project List*******************************//

        $scope.GetProjectList = function () {
            $http({
                method: "GET",
                url: MyApp.rootPath + "QAResultCheck/PendingApprovalList"
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#ProjectListModal').modal('show');
                    $scope.gridProposalListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
                function () {
                    toastr.warning("Error Occurred");
                });
        };

        var columnProjectList = [
            { name: 'Department', displayName: "Department", width: "100" },
            { name: 'ProjectNo', displayName: "Project No", width: "120" },
            { name: 'GenericStrength', displayName: "Generic Strength", width: "220" },
            { name: 'DosageName', displayName: "Dosage Form", width: "150" },
            { name: 'QAControlNo', displayName: "QA Control No", width: "120" },
            { name: 'ItemTypeCode', visible: false },
            { name: 'ItemName', displayName: "Item Name", width: "180" },
            { name: 'Result', visible: false },
            { name: 'QAShareDate', visible: false },
            { name: 'ItemTypeName', displayName: "Item Type", width: "90" },
            { name: 'ManufacturerName', visible: false },
            { name: 'SupplierName', visible: false },
            { name: 'LocalAgentName', visible: false },
            { name: 'BatchNo', visible: false },

            { name: 'QAResult', visible: false },
            { name: 'ResultShareDate', visible: false },
            { name: 'ResultCheckID', visible: false }
            //{ name: 'Remarks', visible: false }
        ];

        $scope.gridProposalListOptions = {
            enableFiltering: true,
            enableSorting: true,
            enableColumnResizing: true,
            columnDefs: columnProjectList,
            rowTemplate: rowTemplate()
        };

        function rowTemplate() {
            return '<div ng-class="{ \'grey\':row.entity.ApprovalStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
                '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
        }

        $scope.rowDblClickComp = function (row) {
            $scope.Reset();

            $scope.uiID = row.entity.ResultCheckID;
            $scope.ProjectNo = row.entity.ProjectNo;
            $scope.GenericStrength = row.entity.GenericStrength;
            $scope.DosageForm = row.entity.DosageName;

            $scope.QAControlNo = row.entity.QAControlNo;
            $scope.ItemTypeCode = row.entity.ItemTypeCode;
            $scope.ItemName = row.entity.ItemName;
            $scope.Result = row.entity.Result;
            $scope.QAShareDate = $filter('FullDateTime')(row.entity.QAShareDate);
            $scope.ItemTypeName = row.entity.ItemTypeName;
            $scope.ManufacturerName = row.entity.ManufacturerName;
            $scope.SupplierName = row.entity.SupplierName;
            $scope.LocalAgentName = row.entity.LocalAgentName;
            $scope.BatchNo = row.entity.BatchNo;

            $scope.QAResult = row.entity.QAResult;
            $scope.ResultShareDate = $filter('FullDateTime')(row.entity.ResultShareDate);
            //$scope.Remarks = row.entity.Remarks;

            $('#ProjectListModal').modal('hide');
        };

        //*****************************Saving Data*******************************//

        $scope.SaveData = function () {
            $scope.QAItemResultCheck = {};

            $scope.QAItemResultCheck.ResultCheckID = $scope.uiID;
            $scope.QAItemResultCheck.QAResult = $scope.QAResult;
            $scope.QAItemResultCheck.ResultShareDate = $scope.ResultShareDate;
            $scope.QAItemResultCheck.Remarks = $scope.Remarks;

            $scope.QAItemResultCheck.ProjectNo = $scope.ProjectNo;
            $scope.QAItemResultCheck.QAControlNo = $scope.QAControlNo;
            $scope.QAItemResultCheck.ItemTypeCode = $scope.ItemTypeCode;
            $scope.QAItemResultCheck.ItemName = $scope.ItemName;
            $scope.QAItemResultCheck.ApprovedRemarks = $scope.Remarks;

            $scope.QAItemResultCheck.ApprovalStatus = $scope.ApprovalStatus;

            $http({
                method: "post",
                url: MyApp.rootPath + "QAResultCheck/InsertOrUpdateApprovalStatus",
                datatype: "json",
                data: { QAItemResultCheck: $scope.QAItemResultCheck, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status === "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.uiCode = response.data.Code;
                    $scope.btnSaveValue = "Save";
                    //$scope.isDisabled = true;
                } else {
                    toastr.error("Failed!");
                }
            });
        }

        //*****************************Loading QA Check List*******************************//

        $scope.GetQACheckList = function () {
            $http({
                method: "GET",
                url: MyApp.rootPath + "QAResultCheck/UpdateApprovalList"
            }).then(function (response) {
                if (response.data !== "" && response.data.length > 0) {
                    $('#CheckListModal').modal('show');
                    $scope.gridCheckListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
                function () {
                    toastr.warning("Error Occurred");
                });
        };

        var columnCheckList = [
            { name: 'Department', displayName: "Department", width: "100" },
            { name: 'ProjectNo', displayName: "Project No", width: "120" },
            { name: 'GenericStrength', displayName: "Generic Strength", width: "220" },
            { name: 'DosageName', displayName: "Dosage Form", width: "150" },
            { name: 'QAControlNo', displayName: "QA Control No", width: "120" },
            { name: 'ItemTypeCode', visible: false },
            { name: 'ItemName', displayName: "Item Name", width: "180" },
            { name: 'Result', visible: false },
            { name: 'QAShareDate', visible: false },
            { name: 'ItemTypeName', displayName: "Item Type", width: "90" },
            { name: 'ManufacturerName', visible: false },
            { name: 'SupplierName', visible: false },
            { name: 'LocalAgentName', visible: false },
            { name: 'BatchNo', visible: false },

            { name: 'QAResult', visible: false },
            { name: 'ResultShareDate', visible: false },
            { name: 'ResultCheckID', visible: false },
            { name: 'ApprovalStatus', visible: false },
            { name: 'ApprovedDate', visible: false },
            { name: 'ApprovedRemarks', visible: false }
        ];

        $scope.gridCheckListOptions = {
            enableFiltering: true,
            enableSorting: true,
            enableColumnResizing: true,
            columnDefs: columnCheckList,
            rowTemplate: rowTemplateCheck()
        };

        function rowTemplateCheck() {
            return '<div ng-class="{ \'grey\':row.entity.ApprovalStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompCheck(row)" >' +
                '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
        }

        $scope.rowDblClickCompCheck = function (row) {
            $scope.Reset();

            $scope.uiID = row.entity.ResultCheckID;
            $scope.ProjectNo = row.entity.ProjectNo;
            $scope.GenericStrength = row.entity.GenericStrength;
            $scope.DosageForm = row.entity.DosageName;

            $scope.QAControlNo = row.entity.QAControlNo;
            $scope.ItemTypeCode = row.entity.ItemTypeCode;
            $scope.ItemName = row.entity.ItemName;
            $scope.Result = row.entity.Result;
            $scope.QAShareDate = $filter('FullDateTime')(row.entity.QAShareDate);
            $scope.ItemTypeName = row.entity.ItemTypeName;
            $scope.ManufacturerName = row.entity.ManufacturerName;
            $scope.SupplierName = row.entity.SupplierName;
            $scope.LocalAgentName = row.entity.LocalAgentName;
            $scope.BatchNo = row.entity.BatchNo;

            $scope.QAResult = row.entity.QAResult;
            $scope.ResultShareDate = $filter('FullDateTime')(row.entity.ResultShareDate);
            $scope.Remarks = row.entity.ApprovedRemarks;

            $scope.ApprovalStatus = row.entity.ApprovalStatus;
            $scope.ApprovedDate = $filter('FullDateTime')(row.entity.ApprovedDate);

            $('#CheckListModal').modal('hide');
        };

        $scope.Reset = function () {
            $scope.uiID = "";
            $scope.ProjectNo = "";
            $scope.DosageForm = "";
            $scope.GenericStrength = "";

            $scope.QAControlNo = "";
            $scope.BatchNo = "";
            $scope.ItemName = "";
            $scope.ItemTypeName = "";
            $scope.ItemTypeCode = "";
            $scope.ManufacturerName = "";
            $scope.SupplierName = "";
            $scope.LocalAgentName = "";
            $scope.Result = "";
            $scope.QAShareDate = "";

            $scope.ApprovalStatus = 'Approved';
            $scope.QAResult = "";
            $scope.ResultShareDate = "";
            $scope.Remarks = "";
            $scope.ApprovedDate = $.datepicker.formatDate('dd/mm/yy', new Date());
            $scope.btnSaveValue = "Save";
        };
    });