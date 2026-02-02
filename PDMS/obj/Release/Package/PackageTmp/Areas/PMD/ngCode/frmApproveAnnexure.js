app.controller("ApproveAnnexureCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(94);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ApproveAnnexure/GetProjectList",
        }).then(function (response) {
            if (response.data != "") {
                $('#ProjectListModal').modal('show');
                $scope.ResetData();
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
    // End Project

    $scope.clearFilters = function () {
        $scope.SearchGrid.grid.clearAllFilters();
    };

    //-----------------Search----------------------------------
    $scope.SearchData = function () {
        $scope.clearFilters();
        $http({
            method: "GET",
            url: MyApp.rootPath + "ApproveAnnexure/SearchData"
        }).then(function (response) {
            if (response.data != "") {
                $('#SearchModal').modal('toggle');
                $scope.SearchGrid.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };
    var SearchColumnList = [
        { name: 'AnnexrureApprovalID', displayName: "ID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'ApprovalStatus', displayName: "Status", width: 100 },
        { name: 'ReceiveDate', displayName: "Receive Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'ProposeToRaHead', displayName: "Propose to RA Head Office", cellFilter: "FullDateTime", width: 100 },
        { name: 'SubmissionDate', displayName: "Submission to DGDA", cellFilter: "FullDateTime", width: 100 },
        { name: 'ApprovalDate', displayName: "Approve from DGDA", cellFilter: "FullDateTime", width: 100 },
        { name: 'AnnexureNo', displayName: "Annexure No", width: 100 },
        { name: 'ValidUpTo', displayName: "Valid UpTo Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'Remarks', displayName: "Remarks", width: 300 },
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
        $scope.uiID = row.entity.AnnexrureApprovalID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.ApprovalStatus = row.entity.ApprovalStatus;
        $scope.ReceiveDate = $filter('FullDateTime')(row.entity.ReceiveDate);
        $scope.ProposeToRaHead = $filter('FullDateTime')(row.entity.ProposeToRaHead);
        $scope.SubmissionDate = $filter('FullDateTime')(row.entity.SubmissionDate);
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        $scope.AnnexureNo = row.entity.AnnexureNo;
        $scope.ValidUpTo = $filter('FullDateTime')(row.entity.ValidUpTo);
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.uiID);
        $('#SearchModal').modal('hide');
    };

    $scope.SaveData = function () {
        var receiveDate = new Date($scope.ReceiveDate.split("/").reverse().join("-"));
        var cReceiveDate = (receiveDate.getMonth() + 1) + '/' + receiveDate.getDate() + '/' + receiveDate.getFullYear();

        if ($scope.ProposeToRaHead == undefined || $scope.ProposeToRaHead == "") {
            var cProposeToRaHead = '';
        } else {
            var proposeToRaHead = new Date($scope.ProposeToRaHead.split("/").reverse().join("-"));
            var cProposeToRaHead = (proposeToRaHead.getMonth() + 1) + '/' + proposeToRaHead.getDate() + '/' + proposeToRaHead.getFullYear();
        }

        if ($scope.SubmissionDate == undefined || $scope.SubmissionDate == "") {
            var cSubmissionDate = '';
        } else {
            var submissionDate = new Date($scope.SubmissionDate.split("/").reverse().join("-"));
            var cSubmissionDate = (submissionDate.getMonth() + 1) + '/' + submissionDate.getDate() + '/' + submissionDate.getFullYear();
        }

        if ($scope.ApprovalDate == undefined || $scope.ApprovalDate == "") {
            var cApprovalDate = '';
        } else {
            var approvalDate = new Date($scope.ApprovalDate.split("/").reverse().join("-"));
            var cApprovalDate = (approvalDate.getMonth() + 1) + '/' + approvalDate.getDate() + '/' + approvalDate.getFullYear();
        }
        if ($scope.ValidUpTo == undefined || $scope.ValidUpTo == "") {
            var cValidUpTo = '';
        } else {
            var validUpTo = new Date($scope.ValidUpTo.split("/").reverse().join("-"));
            var cValidUpTo = (validUpTo.getMonth() + 1) + '/' + validUpTo.getDate() + '/' + validUpTo.getFullYear();
        }

        $scope.SaveDb = {};
        $scope.SaveDb.AnnexrureApprovalID = $scope.uiID;
        $scope.SaveDb.Department = $scope.frmApproveAnnexure.Department;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.ApprovalStatus = $scope.ApprovalStatus;
        $scope.SaveDb.ReceiveDate = cReceiveDate;
        $scope.SaveDb.ProposeToRaHead = cProposeToRaHead;
        $scope.SaveDb.SubmissionDate = cSubmissionDate;
        $scope.SaveDb.ApprovalDate = cApprovalDate;
        $scope.SaveDb.AnnexureNo = $scope.AnnexureNo;
        $scope.SaveDb.ValidUpTo = cValidUpTo;
        $scope.SaveDb.Remarks = $scope.Remarks;

        if ($scope.uiID == '' || typeof $scope.uiID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "ApproveAnnexure/InsertData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "ApproveAnnexure/UpdateData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.ResetData = function () {
        $scope.clearFilters();
        $scope.AnnexrureApprovalID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.Status = "";
        $scope.ReceiveDate = "";
        $scope.ProposeToRaHead = "";
        $scope.SubmissionDate = "";
        $scope.ApprovalDate = "";
        $scope.AnnexureNo = "";
        $scope.ValidUpTo = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    //-------------------Document Loading---------------------------------------//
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
            var FolderName = 'ApproveAnnexure';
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
                PrNo: $scope.ProjectNo, FormName: "frmApproveAnnexure", TrackNo: TrackNo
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