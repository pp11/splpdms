app.controller("BatchTestResultCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(108);
    $scope.btnSaveValue = "Save";
    $scope.Status = $scope.ActiveSts;
    $scope.TrialRequestNoPlaceholder = "";
    $scope.TrialRequestNoClass = "";
    //$scope.TestReqDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    var index = "";

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "BatchTestResult/GetProjectListForBatchTestResult"
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridAllProjectOptions.data = response.data;
                $('#AllProjectModal').modal('show');
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    };
    var columnAllProjectList = [
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "350" }
    ];
    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProjectList,
        rowTemplate: rowAllProjectTemplate()
    };

    function rowAllProjectTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowAllProjectDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowAllProjectDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $http({
            method: "POST",
            url: MyApp.rootPath + "BatchTestResult/GetTrialRequestInfoByProjectNo",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            //$('#TrialInfoDtlOptionsModal').modal('show');
            $scope.gridTrialInfoDtlOptions.data = response.data;
            $scope.TrialRequestNoPlaceholder = "Please Double Click Here";
            $scope.TrialRequestNoClass = "form-white clickable";
        },
            function () {
                toastr.warning("Error Occurred!");
            });
        $('#AllProjectModal').modal('hide');
    };

    $scope.GetTrialInfo = function () {
        if ($scope.ProjectNo == undefined || $scope.ProjectNo == "") {
            return false;
        } else {
            $('#TrialInfoDtlOptionsModal').modal('show');
        }
    };

    var columnTrialInfoDtlOptionsList = [
        { name: 'BatchTestReqMstID', displayName: "BatchTestReqMstID", visible: false },
        { name: 'TestReqNo', displayName: "Test Request No", width: "225" },
        { name: 'TestReqDate', cellFilter: "FullDateTime", displayName: "Test Request Date", width: "225" },
        { name: 'TestReqType', displayName: "Test Request Type", width: "225" },
        { name: 'TrialNo', displayName: "Trial No", width: "225" },
        { name: 'BatchNo', displayName: "Batch No", width: "225" },
        { name: 'BatchSize', displayName: "Batch Size", width: "225" },
        { name: 'SampleDetails', displayName: "Sample Details", width: "325" },
        { name: 'SampleQty', displayName: "Sample Qty", width: "325" },
        { name: 'Remarks', displayName: " Remarks", width: "325" }
    ];

    $scope.gridTrialInfoDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTrialInfoDtlOptionsList,
        rowTemplate: rowTrialInfoDtlOptionsTemplate()
    };

    function rowTrialInfoDtlOptionsTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowTrialInfoDtlOptionsDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowTrialInfoDtlOptionsDblClickComp = function (row) {
        $scope.BatchTestReqMstID = row.entity.BatchTestReqMstID;
        $scope.TestReqNo = row.entity.TestReqNo;
        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.TestReqType = row.entity.TestReqType;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.SampleDetails = row.entity.SampleDetails;
        $scope.SampleQty = row.entity.SampleQty;
        $scope.RemarksBatchTestReq = row.entity.Remarks;
        $scope.GetDocinfo(row.entity.BatchTestReqMstID);
        $http({
            method: "POST",
            url: MyApp.rootPath + "BatchTestResult/GetTestParamInfoByTestReqNo",
            datatype: "json",
            data: { TestReqNo: $scope.TestReqNo }
        }).then(function (response) {
            $scope.gridTestParameterOptions.data = response.data;
        },
            function (response) {
                toastr.warning("Error Occurred!");
            });

        $('#TrialInfoDtlOptionsModal').modal('hide');
    };

    var columnTestParameterDtlOptionsList = [
        { name: 'SlNo', displayName: "Sl No", width: "125" },
        { name: 'ParameterName', displayName: "Test Parameters Details", width: "350" },
        { name: 'ExpectedResult', displayName: "Expected Result", width: "240" },
        { name: 'ActualResult', displayName: "Actual Result", width: "240" },
        {
            name: 'Action ',
            enableFiltering: false,
            enableSorting: false,
            width: "100",
            cellTemplate:
                '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editGridTestParameterOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        }
        //{
        //    name: 'Action',
        //    enableFiltering: false,
        //    enableSorting: false,
        //    width: "100",
        //    cellTemplate:
        //        '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridTestParameterOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        //}
    ];

    $scope.gridTestParameterOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnTestParameterDtlOptionsList
        //rowTemplate: rowTestParameterDtlOptionsTemplate()
    };

    //}
    $scope.addItemGridTestParameterOptions = function () {
        if (index != null) {
            $scope.gridTestParameterOptions.data.splice(index, 1);
        }

        $scope.gridTestParameterOptions.data.push({
            SlNo: $scope.SlNo,
            ParameterName: $scope.ParameterName,
            ExpectedResult: $scope.ExpectedResult,
            ActualResult: $scope.ActualResult
        });
        $scope.SlNo = "";
        $scope.ParameterName = "";
        $scope.ExpectedResult = "";
        $scope.ActualResult = "";
        index = null;
        $('#TestParameterModal').modal('hide');
    };

    $scope.editGridTestParameterOptionsRow = function (row) {
        $('#TestParameterModal').modal('show');
        $scope.SlNo = row.entity.SlNo;
        $scope.ParameterName = row.entity.ParameterName;
        $scope.ExpectedResult = row.entity.ExpectedResult;
        $scope.ActualResult = row.entity.ActualResult;
        index = $scope.gridTestParameterOptions.data.indexOf(row.entity);
    };

    //**************************Docinfo************************************//
    var columnDocList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Proposal No", visible: false },
        { name: 'FormName', displayName: "FormName", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'Size', displayName: "Size", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        {
            name: 'DownloadAction ',
            enableFiltering: false,
            displayName: "Action",
            cellTemplate:
                '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>',
            width: 200
        },
        {
            name: 'ViewAction ',
            enableFiltering: false,
            displayName: "Action",
            cellTemplate:
                '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>',
            width: "200"
        },
        {
            name: 'DeleteAction',
            enableFiltering: false,
            displayName: "Action",
            cellTemplate:
                '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>',
            width: "200"
        }
    ];
    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
        //rowTemplate: rowDoc()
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
        if (row.entity.FormName == "frmFDBatchTestRequest") {
            toastr.warning("Permission Denied");
            return false;
        }
        var r = confirm("Do You want to Remove?");
        if (r) {
            var FolderName = 'TSDProjectWiseVendorInformation';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var prNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: prNo }
            }).then(function (response) {
                if (response.data.Message != " ") {
                    //$('#TSDProjectWiseVendorInfoModal').modal('show');
                    //$scope.gridDocOptions.data = response.data;
                    toastr.success("Successfully Deleted!");
                    var index = $scope.gridDocOptions.data.indexOf(row.entity);
                    $scope.gridDocOptions.data.splice(index, 1);
                } else {
                    toastr.warning("No Data Found!");
                }
            },
                function () {
                    toastr.warning("Error Occurred");
                });
        }
    }
    $scope.UploadDocument = function (FolderName, PrNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.BatchTestReqMstID;
        }
        var prNo = $("#" + PrNoTxtFldId).val();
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
                    url: MyApp.rootPath +
                        'Home/UploadManager?FolderName=' +
                        FolderName +
                        '&PrNo=' +
                        prNo +
                        '&DocName=' +
                        DocName +
                        '&TrackNo=' +
                        trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            //$scope.DocTrackNo = resposnse.TrackNo;
                            $scope.GetDocinfo($scope.BatchTestReqMstID);
                            //toastr.success("Successfully Uploaded!");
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
            params: { PrNo: $scope.ProjectNo, FormNamePrv: "frmFDBatchTestRequest", FormName: "frmBatchTestResult", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridDocOptions.data = response.data;
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        if (!CompareDate($scope.StartDate, $scope.EndDate, "greater")) {
            return false;
        }
        var strDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        var startDate = (strDate.getMonth() + 1) + '/' + strDate.getDate() + '/' + strDate.getFullYear();
        var eDate = new Date($scope.EndDate.split("/").reverse().join("-"));
        var endDate = (eDate.getMonth() + 1) + '/' + eDate.getDate() + '/' + eDate.getFullYear();
        var trDate = new Date($scope.TestReqDate.split("/").reverse().join("-"));
        var testReqDate = (trDate.getMonth() + 1) + '/' + trDate.getDate() + '/' + trDate.getFullYear();

        $scope.BatchTestResult = {};
        $scope.BatchTestResult.BatchTestResultMstID = $scope.uiID;
        $scope.BatchTestResult.ProjectNo = $scope.ProjectNo;
        $scope.BatchTestResult.TestReqNo = $scope.TestReqNo;
        $scope.BatchTestResult.TestReqDate = testReqDate;
        $scope.BatchTestResult.TrialNo = $scope.TrialNo;
        $scope.BatchTestResult.BatchNo = $scope.BatchNo;
        $scope.BatchTestResult.Startdate = startDate;
        $scope.BatchTestResult.EndDate = endDate;
        $scope.BatchTestResult.TestReqType = $scope.TestReqType;
        $scope.BatchTestResult.SampleDetails = $scope.SampleDetails;
        $scope.BatchTestResult.SampleQty = $scope.SampleQty;
        $scope.BatchTestResult.Status = $scope.Status;
        $scope.BatchTestResult.Remarks = $scope.Remarks;

        var gridTestParameterOptions = $scope.gridTestParameterOptions.data;
        if (gridTestParameterOptions.length > 0) {
            for (var i = gridTestParameterOptions.length - 1; i >= 0; i--) {
                if ((gridTestParameterOptions[i].ExpectedResult == "") || (gridTestParameterOptions[i].ExpectedResult == undefined) || (gridTestParameterOptions[i].ActualResult == "") || (gridTestParameterOptions[i].ActualResult == undefined)) {
                    //isValid = false;
                    toastr.warning("Enter your value according to the field!");
                    return false;
                }
            }
        }
        $http({
            method: "post",
            url: MyApp.rootPath + "BatchTestResult/InsertOrUpdateBatchTestResult",
            datatype: "json",
            data: { master: $scope.BatchTestResult, dtl: gridTestParameterOptions, formName: $scope.FormTitle, deptName: $scope.MenuName}
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.GetBatchTestResultList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "BatchTestResult/GetBatchTestResultList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#BatchTestResultModal').modal('show');
                $scope.gridBatchTestResultOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnBatchTestResultList = [
        { name: 'BatchTestResultMstID', displayName: "BatchTestReqMstID ", visible: false },
        { name: 'BatchTestReqMstID', displayName: "BatchTestReqMstID ", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'TestReqNo', displayName: "Test Requst No", width: "120" },
        { name: 'TestReqDate', cellFilter: "FullDateTime", displayName: "Test Requst Date", width: "350" },
        { name: 'TestReqType', displayName: "Test Requst Type", width: "350" },
        { name: 'Status', displayName: "Status", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "350" },
        { name: 'TrialNo', displayName: "Trial No", width: "225" },
        { name: 'BatchNo', displayName: "Batch No", width: "225" },
        { name: 'BatchSize', displayName: "Batch Size", width: "225" },
        { name: 'Startdate', cellFilter: "FullDateTime", displayName: "Start Date", width: "225" },
        { name: 'EndDate', cellFilter: "FullDateTime", displayName: "EndDate", width: "225" },
        { name: 'SampleDetails', displayName: "Sample Details", width: "225" },
        { name: 'SampleQty', displayName: "Sample Qty ", width: "225" },
        { name: 'RemarksBatchTestReq', displayName: "RemarksBatchTestReq", visible: false },
        { name: 'Remarks', displayName: "Remarks ", width: "225" }
    ];

    $scope.gridBatchTestResultOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnBatchTestResultList,
        rowTemplate: rowBatchTestResultTemplate()
    };
    function rowBatchTestResultTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowBatchTestResultDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowBatchTestResultDblClickComp = function (row) {
        $scope.uiID = row.entity.BatchTestResultMstID;
        $scope.BatchTestReqMstID = row.entity.BatchTestReqMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.TestReqNo = row.entity.TestReqNo;
        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);
        $scope.TestReqType = row.entity.TestReqType;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.SampleDetails = row.entity.SampleDetails;
        $scope.SampleQty = row.entity.SampleQty;
        $scope.RemarksBatchTestReq = row.entity.RemarksBatchTestReq;
        $scope.Remarks = row.entity.Remarks;
        $scope.Status = row.entity.Status;

        $scope.StartDate = $filter('FullDateTime')(row.entity.Startdate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        //$scope.TestReqTypeTxtSh = true;
        //$scope.TestReqTypeDrpSh = false;
        //$scope.TestReqTypeTxt = "TestReqType";
        //$scope.TestReqTypeDrp = "";
        $http({
            method: "post",
            url: MyApp.rootPath + "BatchTestResult/GetTestParamDtl",
            datatype: "json",
            data: { BatchTestResultMstID: $scope.uiID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridTestParameterOptions.data = response.data;
            } else {
            }
        });
        $scope.GetDocinfo($scope.BatchTestReqMstID);

        $scope.btnSaveValue = "Update";

        $('#BatchTestResultModal').modal('hide');
    };

    $scope.Reset = function () {
        $scope.TrialRequestNoPlaceholder = "";
        $scope.TrialRequestNoClass = "";
        $scope.btnSaveValue = "Save";
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProjectNo = "";
        $scope.DosageName = "";
        $scope.GenericStrength = "";

        $scope.TrialNo = "";
        $scope.TestReqNo = "";
        $scope.TestReqDate = "";
        $scope.TestReqType = "";
        $scope.BatchNo = "";
        $scope.BatchSize = "";
        $scope.SampleDetails = "";
        $scope.SampleQty = "";

        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.RemarksBatchTestReq = "";
        $scope.Remarks = "";
        $scope.Status = $scope.ActiveSts;

        $scope.gridAllProjectOptions.data = [];
        $scope.gridTestParameterOptions.data = [];
        $scope.gridBatchTestResultOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };
});