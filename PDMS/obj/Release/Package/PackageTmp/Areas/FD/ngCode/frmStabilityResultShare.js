app.controller("StabilityResultShareCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(109);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StabilityResultShare/GetProjectList",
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
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TestReqNo', displayName: "Test Req No", width: 120 },
        { name: 'TestReqDate', displayName: "Test Req Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'BatchNo', displayName: "Batch No", width: 100 },
        { name: 'BatchSize', displayName: "Batch Size", width: 100 },
        { name: 'Duration', displayName: "Duration", width: 100 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'ModeOfPackaging', displayName: "Mode Of Packaging", width: 120 },
        { name: 'Result', displayName: "Stability Result", width: 120 },
        { name: 'ADLStabilityStudyMstID', displayName: "ADLStabilityStudyMstID", visible: false }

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
        $scope.ResetData();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TestReqNo = row.entity.TestReqNo;
        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.Duration = row.entity.Duration;
        $scope.StorageCondition = row.entity.StorageCondition;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.ModeOfPackaging = row.entity.ModeOfPackaging;
        $scope.Result = row.entity.Result;
        $scope.ADLStabilityStudyMstID = row.entity.ADLStabilityStudyMstID;
        $('#ProjectListModal').modal('hide');
    };

    //Save data
    $scope.SaveData = function () {
        var cQAShareDate = null;

        var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

        var testReqDate = new Date($scope.TestReqDate.split("/").reverse().join("-"));
        var cTestReqDate = (testReqDate.getMonth() + 1) + '/' + testReqDate.getDate() + '/' + testReqDate.getFullYear();

        if ($scope.QAShareDate == '' || typeof $scope.QAShareDate == 'undefined') {
            cQAShareDate = null;
        }
        else {
            var qAShareDate = new Date($scope.QAShareDate.split("/").reverse().join("-"));
             cQAShareDate = (qAShareDate.getMonth() + 1) + '/' + qAShareDate.getDate() + '/' + qAShareDate.getFullYear();

            qasharedate = new Date(qAShareDate.getFullYear(), qAShareDate.getMonth(), qAShareDate.getDate());

            if (qasharedate > todayDate) {
                toastr.warning("Stability Result Share Date  Cannot be Greater Than current Date !");

                return false;
            }
        }

        $scope.SaveDb = {};
        $scope.SaveDb.StabilityReportShareID = $scope.uiID;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.BatchNo = $scope.BatchNo;
        $scope.SaveDb.TestReqNo = $scope.TestReqNo;
        $scope.SaveDb.TestReqDate = cTestReqDate;
        $scope.SaveDb.Duration = $scope.Duration;
        $scope.SaveDb.QAShareDate = cQAShareDate;
        $scope.SaveDb.Result = $scope.Result;
        $scope.SaveDb.Remarks = $scope.Remarks;

        if ($scope.uiID == '' || typeof $scope.uiID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "StabilityResultShare/InsertData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    $scope.GetDocinfo($scope.ADLStabilityStudyMstID);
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
                url: MyApp.rootPath + "StabilityResultShare/UpdateData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    $scope.GetDocinfo($scope.ADLStabilityStudyMstID);
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    //Search Data
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StabilityResultShare/SearchData"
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
        { name: 'StabilityReportShareID', displayName: "ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TestReqNo', displayName: "Test Req No", width: 100 },
        { name: 'TestReqDate', displayName: "Test Req Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'QAShareDate', displayName: "QA Share Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'BatchNo', displayName: "Batch No", width: 100 },
        { name: 'BatchSize', displayName: "Batch Size", width: 100 },
        { name: 'Duration', displayName: "Duration", width: 100 },
        { name: 'StorageCondition', displayName: "Storage Condition", width: 100 },
        { name: 'Result', displayName: "Result", width: 100 },
        { name: 'ModeOfPackaging', displayName: "Mode Of Packaging", width: 100 },
        { name: 'Remarks', displayName: "Remarks", width: 300 },
        { name: 'ShareBy', displayName: "Share By", visible: false },
        { name: 'ADLStabilityStudyMstID', displayName: "ADLStabilityStudyMstID", visible: false }

    ];
    $scope.SearchGrid = {
        enableFiltering: true,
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
        $scope.uiID = row.entity.StabilityReportShareID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TestReqNo = row.entity.TestReqNo;
        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.QAShareDate = $filter('FullDateTime')(row.entity.QAShareDate);
        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.Duration = row.entity.Duration;
        $scope.StorageCondition = row.entity.StorageCondition;
        $scope.Result = row.entity.Result;
        $scope.ModeOfPackaging = row.entity.ModeOfPackaging;
        $scope.Remarks = row.entity.Remarks;
        $scope.ShareBy = row.entity.ShareBy;
        $scope.btnSaveValue = "Update";

        $scope.ADLStabilityStudyMstID = row.entity.ADLStabilityStudyMstID;
        $scope.GetDocinfo($scope.ADLStabilityStudyMstID);
        $('#SearchModal').modal('hide');
    };

    //Reset Data
    $scope.ResetData = function () {
        $scope.StabilityReportShareID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.TestReqNo = "";
        $scope.TestReqDate = "";
        $scope.BatchNo = "";
        $scope.BatchSize = "";
        $scope.Duration = "";
        $scope.StorageCondition = "";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.ModeOfPackaging = "";
        $scope.Result = "";
        $scope.ShareBy = "";
        $scope.QAShareDate = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    //Document Loading
    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Proposal No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "50%" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'Size', displayName: "Size", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "25%" },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "25%" }/*,*/
        //{
        //    name: 'DeleteAction', enableFiltering: false, displayName: "Action",
        //    cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200"
        //}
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
            var FolderName = 'StabilityResultShare';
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
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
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
                PrNo: $scope.ProjectNo, FormName: "frmStabilityStudy", TrackNo: TrackNo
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