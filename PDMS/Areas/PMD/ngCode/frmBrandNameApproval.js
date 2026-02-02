app.controller("BrandNameApprovalCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(99);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "BrandNameApproval/GetProjectList",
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

        { name: 'ProjectNo', displayName: "Project No", width: 180 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 500 },
        { name: 'DosageName', displayName: "Dosage Form", width: 200 }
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
        return '<div ng-dblclick="grid.appScope.rowDblClickProject(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickProject = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $('#ProjectListModal').modal('hide');
    };

    // Marketed Brand
    var columnListMarketedBrand = [
        { name: 'MarketType', displayName: "Market Type", width: "20%" },
        { name: 'CompanyName', displayName: "Company Name", width: "35%" },
        { name: 'BrandName', displayName: "Brand Name", width: "25%" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "10%",
            cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.editgridOptionsMarketedBrand(row)"><i class="fa fa-edit"></i>&nbspEdit</button>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "10%",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridgridOptionsMarketedBrand(row)"><i class="fa fa-remove"></i>&nbspDelete</button>'
        }
    ];
    $scope.gridOptionsMarketedBrand = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnListMarketedBrand
        //rowTemplate: rowTemplate()
    };
    $scope.ShowPopUpMarket = function () {
        $scope.MarketTypeModal = "Local";
        $scope.CompanyNameModal = "";
        $scope.BrandNameModal = "";
        index = null;
    }
    $scope.addMarketedBrand = function () {
        if (index != null) {
            $scope.gridOptionsMarketedBrand.data.splice(index, 1);
        }
        $scope.gridOptionsMarketedBrand.data.push({
            MarketType: $scope.MarketTypeModal,
            CompanyName: $scope.CompanyNameModal,
            BrandName: $scope.BrandNameModal,
        });
        $scope.MarketTypeModal = "Local";
        $scope.CompanyNameModal = "";
        $scope.BrandNameModal = "";
        index = null;
        $('#MarketedBrandModal').modal('hide');
    };
    $scope.editgridOptionsMarketedBrand = function (row) {
        $('#MarketedBrandModal').modal('show');
        $scope.MarketTypeModal = row.entity.MarketType;
        $scope.CompanyNameModal = row.entity.CompanyName;
        $scope.BrandNameModal = row.entity.BrandName;
        index = $scope.gridOptionsMarketedBrand.data.indexOf(row.entity);
    };
    $scope.deleteGridgridOptionsMarketedBrand = function (row) {
        index = $scope.gridOptionsMarketedBrand.data.indexOf(row.entity);
        $scope.gridOptionsMarketedBrand.data.splice(index, 1);
    };

    //Proposed Brand
    var columnListProposeddBrand = [
        { name: 'BrandName', displayName: "Brand Name", width: "20%" },
        { name: 'Explanation', displayName: "Explanation", width: "35%" },
        { name: 'BanglaName', displayName: "Bangla Name", width: "25%" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "10%",
            cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.editgridOptionsProposedBrand(row)"><i class="fa fa-edit"></i>&nbspEdit</button>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "10%",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridgridOptionsProposedBrand(row)"><i class="fa fa-remove"></i>&nbspDelete</button>'
        }
    ];
    $scope.gridOptionsProposedBrand = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnListProposeddBrand
    };
    $scope.ShowPopUpProposedBrand = function () {
        $scope.BrandNameModal = "";
        $scope.ExplanationModal = "";
        $scope.BanglaNameModal = "";
        index = null;
    }
    $scope.addProposedBrand = function () {
        if (index != null) {
            $scope.gridOptionsProposedBrand.data.splice(index, 1);
        }
        $scope.gridOptionsProposedBrand.data.push({
            BrandName: $scope.BrandNameModal,
            Explanation: $scope.ExplanationModal,
            BanglaName: $scope.BanglaNameModal,
        });
        $scope.BrandNameModal = "";
        $scope.ExplanationModal = "";
        $scope.BanglaNameModal = "";
        index = null;
        $('#ProposedBrandModal').modal('hide');
    };
    $scope.editgridOptionsProposedBrand = function (row) {
        $('#ProposedBrandModal').modal('show');
        $scope.BrandNameModal = row.entity.BrandName;
        $scope.ExplanationModal = row.entity.Explanation;
        $scope.BanglaNameModal = row.entity.BanglaName;
        index = $scope.gridOptionsProposedBrand.data.indexOf(row.entity);
    };
    $scope.deleteGridgridOptionsProposedBrand = function (row) {
        index = $scope.gridOptionsProposedBrand.data.indexOf(row.entity);
        $scope.gridOptionsProposedBrand.data.splice(index, 1);
    };

    $scope.SaveData = function () {
        var approvalDate = new Date($scope.ApprovalDate.split("/").reverse().join("-"));
        var cApprovalDate = (approvalDate.getMonth() + 1) + '/' + approvalDate.getDate() + '/' + approvalDate.getFullYear();

        $scope.mstData = {};
        $scope.mstData.BrandApprovalMstID = $scope.uiID;
        $scope.mstData.Department = $scope.frmBrandNameApproval.Department;
        $scope.mstData.ProjectNo = $scope.ProjectNo;
        $scope.mstData.ApprovedBrandName = $scope.ApprovedBrandName;
        $scope.mstData.ApprovalDate = cApprovalDate;
        $scope.mstData.Status = $scope.Status;
        $scope.mstData.Remarks = $scope.Remarks;

        var brabdMarketedData = $scope.gridOptionsMarketedBrand.data;

        var brabdProposedData = $scope.gridOptionsProposedBrand.data;

        if (brabdMarketedData != '') {
            if (brabdProposedData != '') {
                $http({
                    method: "post",
                    url: MyApp.rootPath + "BrandNameApproval/InsertOrUpdateData",
                    datatype: "json",
                    data: { branbdMst: $scope.mstData, BrandMarketed: brabdMarketedData, BrandProposed: brabdProposedData, formName: $scope.FormTitle, deptName: $scope.MenuName }
                }).then(function (response) {
                    if (response.data.Status == "Yes") {
                        OperationMsg(response.data.Mode);
                        $scope.uiID = response.data.ID;
                        $scope.btnSaveValue = "Update";
                        $scope.isDisabled = true;
                    } else {
                        toastr.error("Failed!");
                    }
                });
            } else {
                toastr.error("Please enter Proposed Brand Information!");
            }
        } else {
            toastr.error("Please enter Marketed Brand Informaton!");
        }
    };

    //Search
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "BrandNameApproval/SearchData"
        }).then(function (response) {
            if (response.data != "") {
                $('#SearchModal').modal('show');
                $scope.SearchGrid.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    var SearchColumnList = [
        { name: 'BrandApprovalMstID', displayName: "ID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "10%" },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: "25%" },
        { name: 'DosageName', displayName: "Dosage Form", width: "10%" },
        { name: 'ApprovedBrandName', displayName: "Approved Brand Name", width: "20%" },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: "10%" },
        { name: 'Status', displayName: "Status", width: "10%" },
        { name: 'Remarks', displayName: "Remarks", width: "15%" },
    ];
    $scope.SearchGrid = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: SearchColumnList,
        rowTemplate: SearchRowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.SearchGrid = gridApi;
        }
    };
    function SearchRowTemplate() {
        return '<div ng-dblclick="grid.appScope.SearchRowDblClick(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.SearchRowDblClick = function (row) {
        $scope.uiID = row.entity.BrandApprovalMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ApprovedBrandName = row.entity.ApprovedBrandName;
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        $scope.Status = row.entity.Status;
        $scope.Remarks = row.entity.Remarks;

        $http({
            method: "POST",
            url: MyApp.rootPath + "BrandNameApproval/SearchMarketedBrand",
            params: { BrandApprovalMstID: row.entity.BrandApprovalMstID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridOptionsMarketedBrand.data = response.data;
            }
            //else {
            //    toastr.warning("No Data Found!");
            //}
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $http({
            method: "POST",
            url: MyApp.rootPath + "BrandNameApproval/SearchProposedBrand",
            params: { BrandApprovalMstID: row.entity.BrandApprovalMstID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridOptionsProposedBrand.data = response.data;
            }
            //else {
            //    toastr.warning("No Data Found!");
            //}
        }, function () {
            toastr.warning("Error Occurred!");
        });
        $scope.GetDocinfo($scope.uiID)
        $('#SearchModal').modal('hide');
    };

    $scope.clearFilters = function () {
        $scope.SearchGrid.grid.clearAllFilters();
    };

    $scope.ResetData = function () {
        $scope.BrandApprovalMstID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.ApprovedBrandName = "";
        $scope.ApprovalDate = "";
        $scope.Remarks = "";
        $scope.Status = "";
        $scope.gridOptionsMarketedBrand.data = [];
        $scope.gridOptionsProposedBrand.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.clearFilters();

        $scope.btnSaveValue = "Save";
        $scope.isDisabled = false;
    };

    //Document Loading
    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Proposal No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'Size', displayName: "Size", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: 200 },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        {
            name: 'DeleteAction', enableFiltering: false, displayName: "Action",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200"
        }
    ];
    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
    };
    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var win = window.open(src, '_blank');
        win.focus();
    }
    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
            '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
    }
    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Remove?");
        if (r) {
            var FolderName = 'BrandNameApproval';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message != " ") {
                    toastr.success("Successfully Deleted!");
                    var index = $scope.gridDocOptions.data.indexOf(row.entity);
                    $scope.gridDocOptions.data.splice(index, 1);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    }
    $scope.UploadDocument = function (FolderName, ProposalNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var proposalNo = $("#" + ProposalNoTxtFldId).val();
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
        if (files.length <= 0) {
            toastr.warning("Please Select a File !");
            return false;
        }
        var name = files[0].name;

        var regex = new RegExp("(.*?)\.(pdf)$");
        if (!(regex.test(name))) {
            $('#DocFile').val('');
            alert('Please select correct file format');
            return false;
        }

        if (files[0].size > 2097152) // 2 mb for bytes.
        {
            $('#DocFile').val('');
            alert("File size must under 2mb!");
            return false;
        }

        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + proposalNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            $scope.GetDocinfo($scope.uiID);
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] == "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };
    $scope.GetDocinfo = function (TrackNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: {
                PrNo: $scope.ProjectNo, FormName: "frmBrandNameApproval", TrackNo: TrackNo
            }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }
});