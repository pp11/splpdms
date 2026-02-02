app.controller("StabilityStudyCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(106);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //Mode of packaging
    $http({
        method: "GET",
        url: MyApp.rootPath + "PackagingModeInfo/GetActivePackagingList"
    }).then(function (response) {
        $scope.Packagings = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StabilityStudy/GetProjectList",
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

        { name: 'TestReqNo', displayName: "Test Req No", width: 100 },
        { name: 'TestReqDate', displayName: "Test Req Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'BatchNo', displayName: "Batch No", width: 100 },

        { name: 'BatchSize', displayName: "Batch Size", width: 100 },
        { name: 'SampleDetails', displayName: "Sample Type", width: 100 },
        { name: 'SampleQty', displayName: "Sample Qty", width: 100 },

        { name: 'UnitMeasure', displayName: "Unit", width: 100 },
        { name: 'MstRemarks', displayName: "Remarks", width: 250 }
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
        $scope.ResetData();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;

        $scope.TestReqNo = row.entity.TestReqNo;
        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.BatchNo = row.entity.BatchNo;

        $scope.BatchSize = row.entity.BatchSize;
        $scope.SampleDetails = row.entity.SampleDetails;
        $scope.SampleQty = row.entity.SampleQty;

        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.mstRemarks = row.entity.mstRemarks;

        $('#ProjectListModal').modal('hide');

        $http({
            method: "POST",
            url: MyApp.rootPath + "StabilityStudy/GetParameter",
            params: { ProjectNo: row.entity.ProjectNo, TestReqNo: row.entity.TestReqNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridOptionsParameter.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });
    };

    // Test Parameter

    var columnListParameter = [
        { name: 'SlNo', displayName: "Sl. No", width: "7%" },
        { name: 'ParameterName', displayName: "Parameter Name", width: "28%" },
        { name: 'ExpectedResult', displayName: "Expected Result", width: "28%" },
        { name: 'ActualResult', displayName: "Actual Result", width: "28%" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "9%",
            cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.editgridOptionsParameter(row)"><i class="fa fa-edit"></i>&nbspEdit</button>'
        }
    ];
    $scope.gridOptionsParameter = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnListParameter
    };
    $scope.editgridOptionsParameter = function (row) {
        $('#ParameterModal').modal('show');
        $scope.SlNoModal = row.entity.SlNo;
        $scope.ParameterNameModal = row.entity.ParameterName;
        $scope.ExpectedResultModal = row.entity.ExpectedResult;
        $scope.ActualResultModal = row.entity.ActualResult;
        index = $scope.gridOptionsParameter.data.indexOf(row.entity);
    };
    $scope.addParameter = function () {
        if (index != null) {
            $scope.gridOptionsParameter.data.splice(index, 1);
        }
        $scope.gridOptionsParameter.data.unshift({
            SlNo: $scope.SlNoModal,
            ParameterName: $scope.ParameterNameModal,
            ExpectedResult: $scope.ExpectedResultModal,
            ActualResult: $scope.ActualResultModal,
        });
        $scope.SlNoModal = "";
        $scope.ParameterNameModal = "";
        $scope.ExpectedResultModal = "";
        $scope.ActualResultModal = "";
        index = null;
        $('#ParameterModal').modal('hide');
    };

    $scope.SaveData = function () {
        var testReqDate = new Date($scope.TestReqDate.split("/").reverse().join("-"));
        var cTestReqDate = (testReqDate.getMonth() + 1) + '/' + testReqDate.getDate() + '/' + testReqDate.getFullYear();

        var startDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        var cStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        if ($scope.EndDate == undefined || $scope.EndDate == "") {
            var cEndDate = '';
        } else {
            var endDate = new Date($scope.EndDate.split("/").reverse().join("-"));
            var cEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
        }

        if ($scope.FDShareDate == undefined || $scope.FDShareDate == "") {
            var cFDShareDate = '';
        } else {
            var fDShareDate = new Date($scope.FDShareDate.split("/").reverse().join("-"));
            var cFDShareDate = (fDShareDate.getMonth() + 1) + '/' + fDShareDate.getDate() + '/' + fDShareDate.getFullYear();
        }

        $scope.stabilityMstData = {};
        $scope.stabilityMstData.ADLStabilityStudyMstID = $scope.uiID;
        $scope.stabilityMstData.ProjectNo = $scope.ProjectNo;
        $scope.stabilityMstData.TestReqNo = $scope.TestReqNo;
        $scope.stabilityMstData.BatchNo = $scope.BatchNo;
        $scope.stabilityMstData.TestReqDate = cTestReqDate;
        $scope.stabilityMstData.Duration = $scope.Duration;
        $scope.stabilityMstData.StabilityResult = $scope.StabilityResult;
        $scope.stabilityMstData.StartDate = cStartDate;
        $scope.stabilityMstData.EndDate = cEndDate;
        $scope.stabilityMstData.ModeOfPackaging = $scope.frmStabilityStudy.ModeOfPackaging;
        $scope.stabilityMstData.StorageCondition = $scope.StorageCondition;
        $scope.stabilityMstData.TestBy = $scope.TestBy;
        $scope.stabilityMstData.FDShareDate = cFDShareDate;
        $scope.stabilityMstData.Remarks = $scope.Remarks;

        var stabilityDtlData = $scope.gridOptionsParameter.data;

        $http({
            method: "post",
            url: MyApp.rootPath + "StabilityStudy/InsertOrUpdateData",
            datatype: "json",
            data: { stabilityMst: $scope.stabilityMstData, stabilityDtl: stabilityDtlData, formName: $scope.FormTitle, deptName: $scope.MenuName}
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
    };

    //Search
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "StabilityStudy/SearchData"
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
        { name: 'ADLStabilityStudyMstID', displayName: "ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TestReqNo', displayName: "Test Req No", width: 100 },
        { name: 'TestReqDate', displayName: "Test Req Date", cellFilter: "FullDateTime", width: 120 },

        { name: 'BatchNo', displayName: "Batch No", width: 120 },
        { name: 'BatchSize', displayName: "Batch Size", width: 100 },
        { name: 'SampleDetails', displayName: "Sample Type", width: 100 },
        { name: 'SampleQty', displayName: "Sample Qty", width: 120 },
        { name: 'UnitMeasure', displayName: "Unit", width: 50 },
        { name: 'mstRemarks', displayName: "Remarks", visible: false  },
        { name: 'Duration', displayName: "Duration", width: 100 },
        { name: 'StabilityResult', displayName: "Stability Result", width: 120 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'ModeOfPackaging', displayName: "Mode Of Packaging", width: 120 },
        { name: 'StorageCondition', displayName: "Storage Condition", width: 150 },
        { name: 'TestBy', displayName: "TestBy", visible: false },
        { name: 'FDShareDate', displayName: "Share Date With FD", cellFilter: "FullDateTime", width: 160 },
        { name: 'Remarks', displayName: "Remarks", width: 200 },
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
        $scope.uiID = row.entity.ADLStabilityStudyMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TestReqNo = row.entity.TestReqNo;
        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);

        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.SampleDetails = row.entity.SampleDetails;
        $scope.SampleQty = row.entity.SampleQty;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.mstRemarks = row.entity.mstRemarks;

        $scope.Duration = row.entity.Duration;
        $scope.StabilityResult = row.entity.StabilityResult;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.frmStabilityStudy.ModeOfPackaging = row.entity.ModeOfPackaging;
        $scope.StorageCondition = row.entity.StorageCondition;
        $scope.TestBy = row.entity.TestBy;
        $scope.FDShareDate = $filter('FullDateTime')(row.entity.FDShareDate);
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";

        $http({
            method: "POST",
            url: MyApp.rootPath + "StabilityStudy/SearchDtl",
            params: { MstID: row.entity.ADLStabilityStudyMstID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridOptionsParameter.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $scope.GetDocinfo($scope.uiID)
        $('#SearchModal').modal('hide');
    };

    //Reset Data
    $scope.ResetData = function () {
        $scope.ADLStabilityStudyMstID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.Status = "Active";

        $scope.TestReqNo = "";
        $scope.TestReqDate = "";
        $scope.BatchNo = "";
        $scope.BatchSize = "";

        $scope.SampleDetails = "";
        $scope.SampleQty = "";
        $scope.UnitMeasure = "";
        $scope.mstRemarks = "";

        $scope.frmStabilityStudy.ModeOfPackaging  = "";

        $scope.Duration = "One Month";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.StorageCondition = "";
        $scope.StabilityResult = "";
        $scope.FDShareDate = "";
        $scope.Remarks = "";

        $scope.gridOptionsParameter.data = [];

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
            var FolderName = 'StabilityStudy';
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