app.controller("frmSendMaterialInformation", function ($scope, $http, $filter) {
    $scope.EventPerm(91);
    $scope.btnSaveValue = "Save";
    $scope.SendToQADate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = "";
    $scope.projectName = null;
    $scope.ProposalNo = null;
    $scope.productName = null;
    $scope.proposalList = [];
    $scope.employees = [];
    $scope.departments = [];
    $scope.selectedDepartment = null;
    $scope.TSDMaterialSendInfo = $scope.TSDMaterialSendInfo || {};
    $scope.selectedEmployee = null;
    $scope.MaterialReceiverName = "";
    $scope.Email = "";
    $scope.selectedProjectType = '';
    $scope.ProjectName = '';
    $scope.selectedProposalNo = null;
    $scope.ProposalNo = '';
    $scope.productName = '';
    $scope.proposals = [];
    $scope.proposalDetails = null;

    $scope.updateEmail = function ($item, $model) {
        if ($item) {
            $scope.Email = $item.Email;
            $scope.MaterialReceiverName = $item.EmployeeName;
        }
    };

    $scope.updateDepartment = function ($item, $model) {
        if ($item) {
            $scope.selectedDepartment = $item;
            $scope.TSDMaterialSendInfo.Department = $item.DepartmentName;
        }
    };

    $scope.GetEmployeeList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendMaterialInformation/GetEmployeeList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.employees = response.data;
            } else {
                toastr.warning("No Employees Found!");
            }
        }, function () {
            toastr.warning("Error Occurred While Loading Employees");
        });
    };

    $scope.GetEmployeeList();

    $scope.GetDepartmentList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendMaterialInformation/GetDepartmentList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.departments = response.data;

                // If editing, set the selected department
                if ($scope.TSDMaterialSendInfo.Department) {
                    $scope.selectedDepartment = $scope.departments.find(
                        d => d.Department === $scope.TSDMaterialSendInfo.Department
                    );
                }
            } else {
                toastr.warning("No departments Found!");
            }
        }, function () {
            toastr.warning("Error Occurred While Loading departments");
        });
    };
    $scope.GetDepartmentList();

    $scope.onProjectTypeChange = function () {
        // Reset values
        $scope.ProposalNo = null;
        $scope.ProductName = '';
        $scope.proposalDetails = null;
        $scope.ProjectTypeName = '';

        // If New Product is selected, load proposals
        if ($scope.ProjectType === 'New Product') {
            $scope.GetAllProposals();
        }
    };
    
    $scope.GetAllProposals = function () {
        $http({
            method: 'GET',
            url: MyApp.rootPath + 'SendMaterialInformation/GetAllProposals'
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.proposals = response.data;
            } else {
                toastr.warning("No proposals found!");
            }
        }, function () {
            toastr.warning("Error occurred while loading proposals!");
        });
    };


    $scope.$watch('ProposalNo', function (newVal) {
        if (newVal) {
            getProposalDetails(newVal);
        }
    });

    function getProposalDetails(proposalNo) {
        $http({
            method: 'GET',
            url: MyApp.rootPath + 'SendMaterialInformation/GetProposalDetails',
            params: { proposalNo: proposalNo }
        }).then(function (response) {
            if (response.data) {
                $scope.proposalDetails = response.data;
                // Example: Check if proposalNo exists in current proposals list
                const proposalExists = $scope.proposals && $scope.proposals.some(p => p.ProposalNo === proposalNo);

                // 🔁 Call GetAllProposals if proposal not found in current list
                if (!proposalExists) { 
                    $scope.GetAllProposals();
                }
                if ($scope.proposalDetails.ProposalDate) {
                    var dateValue = new Date(parseInt($scope.proposalDetails.ProposalDate.substr(6)));
                    $scope.proposalDetails.ProposalDate = dateValue.toLocaleDateString();
                } else {
                    $scope.proposalDetails.ProposalDate = '';
                }
            } else {
                toastr.warning("No proposal details found!");
            }
        }, function () {
            toastr.warning("Error occurred while loading proposal details!");
        });
    };
    //****************************ActiveCurrencyList*********************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "CurrencyInfo/GetActiveCurrencyList"
    }).then(function (response) {
        $scope.CurrencyInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //*************************************************************//

    //*********************grid TSDProjectInfoOptions******************************************//
    var columnTSDSendMaterialInfoList = [
        { name: 'MaterialType', displayName: "Material Type", width: "80" },
        { name: 'MaterialName', displayName: "Material Name", width: "150" },
        { name: 'ItemCode', displayName: "Item Code (As per SAP)", width: "100" },
        { name: 'ProjectType', displayName: "Project Type", width: "120" },
        { name: 'Plant', displayName: "Plant", width: "120" },
        { name: 'Currency', displayName: "Currency Code", visible: false },
        //{ name: 'CurrencyName', displayName: "Currency", visible: true, width: "110" },
        { name: 'ManufacturerName', displayName: "Manufacturer Name", width: "150" },
        { name: 'RequisitionDate', displayName: "Req. Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'EntryDate', displayName: "Material Sending Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'TsdAassignedName', displayName: "TSD Assigned Colleague", width: "120" },
        { name: 'MaterialRequestedBy', displayName: "Material Requested By", width: "120" }
    ];

    $scope.gridTSDSendMaterialInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableGridMenu: true,
        exporterMenuCsv: true,
        exporterMenuExcel: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTSDSendMaterialInfoList,
        exporterFieldCallback: function (grid, row, col, input) {
            if (col.name === "RequisitionDate" || col.name === "PoDate") {
                return new Date(parseInt(input.substr(6))).toLocaleDateString('en-GB');
            }
            return input;
        },
        rowTemplate: rowTsdSendMaterialInfoTemplate()
    };

    function rowTsdSendMaterialInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickTSDSendMaterialInfo(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickTSDSendMaterialInfo = function (row) {
        $scope.DocTrackNo = "";
        $scope.uiID = row.entity.Id;
        $scope.uiCode = row.entity.ProposalNo;

        $scope.selectedDepartment = $scope.departments.find(dept => dept.DepartmentName === row.entity.Department);
        $scope.selectedEmployee = $scope.employees.find(emp => emp.EmployeeName === row.entity.MaterialReceiverName);

        if (!$scope.selectedDepartment && row.entity.Department) {
            $scope.selectedDepartment = { DepartmentName: row.entity.Department };
        }
        if (!$scope.selectedEmployee && row.entity.MaterialReceiverName) {
            $scope.selectedEmployee = { EmployeeName: row.entity.MaterialReceiverName };
        }
        $scope.MaterialType = row.entity.MaterialType;
        $scope.MaterialName = row.entity.MaterialName;
        $scope.ItemCode = row.entity.ItemCode;
        $scope.ProjectType = row.entity.ProjectType;
        $scope.Plant = row.entity.Plant;
        $scope.ManufacturerName = row.entity.ManufacturerName;
        $scope.RequisitionDateModal = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.PoDateModal = $filter('FullDateTime')(row.entity.PoDate);
        $scope.EntryDate = $filter('FullDateTime')(row.entity.EntryDate);
        $scope.SupplierName = row.entity.SupplierName;
        $scope.LocalAgent = row.entity.LocalAgent;
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.Quantity = row.entity.Quantity;
        $scope.ProcurementType = row.entity.ProcurementType;
        $scope.PoNumber = row.entity.PoNumber;
        $scope.PoDate = row.entity.PoDate;
        $scope.MaterialType = row.entity.MaterialType;
        $scope.PurposeOfMaterial = row.entity.PurposeOfMaterial;
        $scope.Remarks = row.entity.Remarks;
        $scope.ProjectType = row.entity.ProjectType;
        $scope.ProjectName = row.entity.ProjectName;
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProductName = row.entity.ProductName;
        $scope.MaterialRequestedBy = row.entity.MaterialRequestedBy;
        $scope.Plant = row.entity.Plant;
        $scope.Department = row.entity.Department;
        $scope.MaterialReceiverName = row.entity.MaterialReceiverName;
        $scope.Email = row.entity.Email;
        $scope.AnnualRequirement = row.entity.AnnualRequirement;
        $scope.Price = Number(row.entity.Price);
        $scope.frmSendMaterialInformation.Currency = row.entity.Currency;        
        $scope.Moq = row.entity.Moq;
        $scope.LeadTime = row.entity.LeadTime;
        $scope.StorageCondition = row.entity.StorageCondition;
        $scope.PackingMode = row.entity.PackingMode;
        $scope.SiteAddress = row.entity.SiteAddress;
        $scope.MaterialTypeName = row.entity.MaterialTypeName;
        $scope.ProjectTypeName = row.entity.ProjectTypeName;
        $scope.Reference = row.entity.Reference;
        $scope.Indication = row.entity.Indication;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.ProposalDate = row.entity.ProposalDate;


        $scope.isDisabled = true;
        $scope.btnSaveValue = "Update";
        $('#TSDSendMaterialInfoModal').modal('hide');

        // Fix: Clear proposal details if the project type is 'product'
        if ($scope.ProjectName === 'product') {
            $scope.ProposalNo = "";
            $scope.proposalDetails = null; // Clear proposal-related data
        }

        if ($scope.ProjectName === 'proposal' && row.entity.ProposalNo) {
            const proposalExists = $scope.proposals.some(p => p.ProposalNo === row.entity.ProposalNo);

            if (!proposalExists && $scope.proposals.length > 0) {
                $scope.proposals.push({ ProposalNo: row.entity.ProposalNo });
            } else if (!proposalExists) {
                $scope.GetAllProposals();
            }
            getProposalDetails(row.entity.ProposalNo);
        }
    };

    //**************************TSDProjectInfo******************************//
    function convertDateFormat(date) {
        var dateParts = date.split('/');  // Split the dd/mm/yyyy string
        return dateParts[2] + '-' + dateParts[1] + '-' + dateParts[0];  // Return yyyy-MM-dd format
    }
    $scope.GetTSDSendMaterialInformationList = function () {
        var startDate = $scope.startDate ? convertDateFormat($scope.startDate) : null;
        var endDate = $scope.endDate ? convertDateFormat($scope.endDate) : null;

        $http({
            method: "GET",
            url: MyApp.rootPath + "SendMaterialInformation/GetTSDSendMaterialInfo",
            params: {
                startDate: startDate,
                endDate: endDate
            }
        }).then(function (response) {
            if (response.data && response.data.message === "No data found") {
                toastr.warning("No Data Found!");
                $scope.gridTSDSendMaterialInfoOptions.data = [];
            } else if (response.data.length > 0) {
                $('#TSDSendMaterialInfoModal').modal('show');
                $scope.gridTSDSendMaterialInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
                $scope.gridTSDSendMaterialInfoOptions.data = [];
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //**************************************************************************************//
    $scope.$watch('selectedProposalNo', function (newValue) {
        console.log("Selected Proposal:", newValue, $scope.proposal);
    });
    $scope.SaveData = function () {
        var ConvertedRequisitionDate = null;
        var ConvertedPoDate = null;

        if (!$scope.MaterialName) {
            alert("Please enter the material name");
            return;
        }

        if (!$scope.ItemCode) {
            alert("Please enter the item code");
            return;
        }

        if (!$scope.RequisitionDateModal) {
            alert("Please provide requisition date");
            return;
        }

        if (!$scope.ProjectType) {
            alert("Please enter project type");
            return;
        }

        if (!$scope.selectedDepartment) {
            alert("Please provide department information");
            return;
        }

        if (!$scope.Email) {
            alert("Please provide material receiver information");
            return;
        }

        var RequisitionDate = new Date($scope.RequisitionDateModal.split("/").reverse().join("-"));
        ConvertedRequisitionDate = (RequisitionDate.getMonth() + 1) + '/' + RequisitionDate.getDate() + '/' + RequisitionDate.getFullYear();

        if ($scope.PoDate) {
            var PoDate = new Date($scope.PoDateModal.split("/").reverse().join("-"));
            ConvertedPoDate = (PoDate.getMonth() + 1) + '/' + PoDate.getDate() + '/' + PoDate.getFullYear();
        }
        $scope.TSDMaterialSendInfo = {};
        $scope.TSDMaterialSendInfo.Id = $scope.uiID;
        $scope.TSDMaterialSendInfo.MaterialName = $scope.MaterialName;
        $scope.TSDMaterialSendInfo.ItemCode = $scope.ItemCode;
        $scope.TSDMaterialSendInfo.SupplierName = $scope.SupplierName;
        $scope.TSDMaterialSendInfo.LocalAgent = $scope.LocalAgent;
        $scope.TSDMaterialSendInfo.ManufacturerName = $scope.ManufacturerName;
        $scope.TSDMaterialSendInfo.RequisitionNo = $scope.RequisitionNo;
        $scope.TSDMaterialSendInfo.RequisitionDate = ConvertedRequisitionDate;
        $scope.TSDMaterialSendInfo.BatchNo = $scope.BatchNo;
        $scope.TSDMaterialSendInfo.Quantity = $scope.Quantity;
        $scope.TSDMaterialSendInfo.ProcurementType = $scope.ProcurementType;
        $scope.TSDMaterialSendInfo.PoNumber = $scope.PoNumber;
        $scope.TSDMaterialSendInfo.PoDate = ConvertedPoDate;
        $scope.TSDMaterialSendInfo.MaterialType = $scope.MaterialType;
        $scope.TSDMaterialSendInfo.PurposeOfMaterial = $scope.PurposeOfMaterial;
        $scope.TSDMaterialSendInfo.Remarks = $scope.Remarks;
        $scope.TSDMaterialSendInfo.ProjectType = $scope.ProjectType;
        $scope.TSDMaterialSendInfo.Currency = $scope.frmSendMaterialInformation.Currency;
        $scope.TSDMaterialSendInfo.ProposalNo = $scope.ProposalNo;

        $scope.TSDMaterialSendInfo.MaterialRequestedBy = $scope.MaterialRequestedBy;
        $scope.TSDMaterialSendInfo.Plant = $scope.Plant;
        $scope.TSDMaterialSendInfo.Department = $scope.selectedDepartment.DepartmentName;
        $scope.TSDMaterialSendInfo.MaterialReceiverName = $scope.MaterialReceiverName;
        $scope.TSDMaterialSendInfo.Email = $scope.Email;
        $scope.TSDMaterialSendInfo.AnnualRequirement = $scope.AnnualRequirement;
        $scope.TSDMaterialSendInfo.Price = $scope.Price;
        $scope.TSDMaterialSendInfo.Moq = $scope.Moq;
        $scope.TSDMaterialSendInfo.LeadTime = $scope.LeadTime;
        $scope.TSDMaterialSendInfo.StorageCondition = $scope.StorageCondition;
        $scope.TSDMaterialSendInfo.PackingMode = $scope.PackingMode;
        $scope.TSDMaterialSendInfo.SiteAddress = $scope.SiteAddress;
        $scope.TSDMaterialSendInfo.MaterialTypeName = $scope.MaterialTypeName;
        $scope.TSDMaterialSendInfo.ProjectTypeName = $scope.ProjectTypeName;
        if ($scope.ProjectName === "proposal") {
            $scope.TSDMaterialSendInfo.ProposalDate = $scope.proposalDetails.ProposalDate;
            $scope.TSDMaterialSendInfo.GenericStrength = $scope.proposalDetails.GenericStrength;
            $scope.TSDMaterialSendInfo.Indication = $scope.proposalDetails.Indication;
            $scope.TSDMaterialSendInfo.Reference = $scope.proposalDetails.Reference;
        } else {
            $scope.TSDMaterialSendInfo.ProjectName = $scope.ProjectName;
            $scope.TSDMaterialSendInfo.ProductName = $scope.ProductName;
        }

        $http({
            method: "post",
            url: MyApp.rootPath + "SendMaterialInformation/InsertOrUpdateSendMaterial",
            datatype: "json",
            data: { TSDMaterialSendInfo: $scope.TSDMaterialSendInfo, formName: 'SendMaterialInfo', deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";

                $http.get(MyApp.rootPath + "SendMaterialInformation/GetUpdatedData", {
                    params: { poNo: $scope.ProjectNo }
                }).then(function (response) {
                    $scope.ItemTypeInfoes = response.data;
                });
            }
            else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.MaterialName = "";
        $scope.SupplierName = "";
        $scope.LocalAgent = "";
        $scope.ItemCode = "";
        $scope.RequisitionDateModal = null;
        $scope.ManufacturerName = "";
        $scope.RequisitionNo = "";
        $scope.BatchNo = "";
        $scope.Quantity = "";
        $scope.ProcurementType = "";
        $scope.PoNumber = "";
        $scope.PoDate = "";
        $scope.MaterialType = "";
        $scope.PurposeOfMaterial = "";
        $scope.Remarks = "";
        $scope.ProjectType = "";
        $scope.ProjectName = "";
        $scope.ProposalNo = "";
        $scope.ProductName = "";
        $scope.MaterialRequestedBy = "";
        $scope.Plant = "";
        $scope.selectedDepartment = null;
        $scope.selectedEmployee = null;
        $scope.Email = "";
        $scope.AnnualRequirement = "";
        $scope.Price = "";
        $scope.Moq = "";
        $scope.LeadTime = "";
        $scope.StorageCondition = "";
        $scope.PackingMode = "";
        $scope.SiteAddress = "";
        $scope.proposalDetails.Reference = "";
        $scope.proposalDetails.Indication = "";
        $scope.proposalDetails.GenericStrength = "";
        $scope.proposalDetails.ProposalDate = "";
        $scope.btnSaveValue = "Save";
        $scope.gridTSDSendMaterialInfo.data = [];
    };
});