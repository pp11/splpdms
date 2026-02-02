app.controller("FDBatchTestRequestCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(104);
    $scope.btnSaveValue = "Save";
    $scope.Status = $scope.ActiveSts;
    //$scope.TestReqTypeTxtSh = false;
    //$scope.TestReqTypeDrpSh = true;
    //$scope.TestReqTypeTxt = "";
    //$scope.TestReqTypeDrp = "TestReqType";
    $scope.TrialNoPlaceholder = "";
    $scope.TrialNoClass = "";
    $scope.TestReqDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    var index = "";

    $http({
        method: "GET",
        url: MyApp.rootPath + "UnitInfo/GetUnitInfo"
    }).then(function (response) {
        if (response.data !== "" && response.data.length > 0) {
            $scope.units = response.data;
        } else {
            //toastr.warning("No Data Found!");
        }
    }, function () {
        toastr.warning("Error Occurred");
    });
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDBatchTestRequest/GetProjectListForFDBatchTestRequest"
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
            url: MyApp.rootPath + "FDBatchTestRequest/GetTrialInfoByProjectNo",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            //$('#TrialInfoDtlOptionsModal').modal('show');
            $scope.gridTrialInfoDtlOptions.data = response.data;
            $scope.TrialNoPlaceholder = "Please Double Click Here";
            $scope.TrialNoClass = "form-white clickable";
        },
            function () {
                toastr.warning("Error Occurred!");
            });
        $('#AllProjectModal').modal('hide');
    };

    $scope.GetTrialInfo = function () {
        if ($scope.ProjectNo == undefined || $scope.ProjectNo == "") {
            toastr.warning("Please Select Project First!");
            return false;
        } else {
            $('#TrialInfoDtlOptionsModal').modal('show');
        }
    };

    var columnTrialInfoDtlOptionsList = [
        { name: 'TrialNo', displayName: "Trial No", width: "160" },
        { name: 'BatchNo', displayName: "Batch No", width: "200" },
        { name: 'BatchSize', displayName: "Batch Size", width: "200" },
        { name: 'TrialDuration', displayName: "Trial Duration", width: "325" }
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
        $scope.TrialNo = row.entity.TrialNo;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.TrialDuration = row.entity.TrialDuration;
        $scope.frmFDBatchTestRequest.TestReqType
        $scope.SampleDetails = "";
        $scope.SampleQty = "";
        $scope.UnitMeasureModal = "";
        $scope.Remarks = "";
        $scope.gridDocOptions.data = [];
        $scope.gridTestParameterOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "FDBatchTestRequest/GetTestInfoByTrialNo",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo, TrialNo: $scope.TrialNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.TestReq = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function (response) {
                toastr.warning("Error Occurred!");
            });

        $('#TrialInfoDtlOptionsModal').modal('hide');
    };

    var columnTestParameterDtlOptionsList = [
        { name: 'SlNo', displayName: "Sl No", width: "225" },
        { name: 'ParameterName', displayName: "Parameter Name", width: "620" },
        {
            name: 'Action ',
            enableFiltering: false,
            enableSorting: false,
            width: "100",
            cellTemplate:
                '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editGridTestParameterOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action',
            enableFiltering: false,
            enableSorting: false,
            width: "100",
            cellTemplate:
                '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridTestParameterOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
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
    $scope.ShowDataPopUp = function () {
        $scope.SlNo = "";
        $scope.ParameterName = "";
        index = null;
        var gridTestParameterOptions = $scope.gridTestParameterOptions.data;
        var rowCount = gridTestParameterOptions.length;

        if (rowCount == 0) {
            rowCount = 1;
        } else {
            var lastNo = parseInt(rowCount) - 1;
            rowCount = $scope.gridTestParameterOptions.data[lastNo].SlNo;
            rowCount = rowCount + 1;
        }
        $scope.SlNo = rowCount;
        $('#TestParameterModal').modal('show');
    }
    $scope.addItemGridTestParameterOptions = function () {
        if (index != null) {
            $scope.gridTestParameterOptions.data.splice(index, 1);
        }
        var gridTestParameterOptions = $scope.gridTestParameterOptions.data;
        //var rowCount = gridTestParameterOptions.length;

        //if (rowCount == 0) {
        //    rowCount = 1;
        //}
        //else {
        //    var lastNo = parseInt(rowCount) - 1;
        //    rowCount = $scope.gridTestParameterOptions.data[lastNo].SlNo;
        //    rowCount = rowCount + 1;
        //}
        $scope.gridTestParameterOptions.data.push({
            SlNo: $scope.SlNo,
            ParameterName: $scope.ParameterName
        });
        $scope.SlNo = "";

        $scope.ParameterName = "";
        index = null;
        $('#TestParameterModal').modal('hide');
    };

    $scope.editGridTestParameterOptionsRow = function (row) {
        $('#TestParameterModal').modal('show');
        $scope.SlNo = row.entity.SlNo;
        $scope.ParameterName = row.entity.ParameterName;
        index = $scope.gridTestParameterOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridTestParameterOptionsRow = function (row) {
        index = $scope.gridTestParameterOptions.data.indexOf(row.entity);
        $scope.gridTestParameterOptions.data.splice(index, 1);
    };

    //**************************Docinfo************************************//
    var columnDocList = [
        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Pr No", visible: false },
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
            trackNo = $scope.uiID;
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
                            $scope.GetDocinfo($scope.uiID);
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmFDBatchTestRequest", TrackNo: TrackNo }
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
        var trDate = new Date($scope.TestReqDate.split("/").reverse().join("-"));
        var testReqDate = (trDate.getMonth() + 1) + '/' + trDate.getDate() + '/' + trDate.getFullYear();
        // var eDate = new Date($scope.EndDate.split("/").reverse().join("-"));
        //var endDate = (eDate.getMonth() + 1) + '/' + eDate.getDate() + '/' + eDate.getFullYear();

        $scope.FDBatchTestRequest = {};
        $scope.FDBatchTestRequest.BatchTestReqMstID = $scope.uiID;
        $scope.FDBatchTestRequest.ProjectNo = $scope.ProjectNo;
        $scope.FDBatchTestRequest.TestReqNo = $scope.uiCode;
        $scope.FDBatchTestRequest.TestReqDate = testReqDate;
        $scope.FDBatchTestRequest.TrialNo = $scope.TrialNo;
        $scope.FDBatchTestRequest.BatchNo = $scope.BatchNo;
        $scope.FDBatchTestRequest.TestReqType = $scope.frmFDBatchTestRequest.TestReqType;
        $scope.FDBatchTestRequest.SampleDetails = $scope.SampleDetails;
        $scope.FDBatchTestRequest.SampleQty = $scope.SampleQty;
        $scope.FDBatchTestRequest.UnitMeasure = $scope.UnitMeasureModal;

        $scope.FDBatchTestRequest.Remarks = $scope.Remarks;

        var gridTrialInfoDtlOptions = $scope.gridTestParameterOptions.data;
        $http({
            method: "post",
            url: MyApp.rootPath + "FDBatchTestRequest/InsertOrUpdateFDBatchTestRequest",
            datatype: "json",
            data: { master: $scope.FDBatchTestRequest, dtl: gridTrialInfoDtlOptions, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.uiCode = response.data.Code;
                if (response.data.Mode == "Unique") { return false; }
                $scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.GetFDBatchTestRequestList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDBatchTestRequest/GetFDBatchTestRequestList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#FDBatchTestRequestModal').modal('show');
                $scope.gridFDBatchTestRequestOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnFdBatchTestRequestList = [
        { name: 'BatchTestReqMstID', displayName: "BatchTestReqMstID ", visible: false },

        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "250" },
        { name: 'TestReqNo', displayName: "Test Requst No", width: "120" },
        { name: 'TestReqDate', cellFilter: "FullDateTime", displayName: "Test Requst Date", width: "120" },
        { name: 'testReqType', displayName: "Test Requst Type", width: "180" },
        { name: 'TrialNo', displayName: "Trial No", width: "120" },
        { name: 'TrialDuration', displayName: "Trial Duration", width: "180" },
        { name: 'BatchNo', displayName: "Batch No", width: "120" },
        { name: 'BatchSize', displayName: "Batch Size", width: "120" },
        { name: 'SampleDetails', displayName: "Sample Details", width: "225" },
        { name: 'SampleQty', displayName: "Sample Qty ", width: "120" },
        { name: 'UnitMeasure', displayName: "Unit Measure ", width: "120" },
        { name: 'Remarks', displayName: "Remarks ", width: "225" }

    ];

    $scope.gridFDBatchTestRequestOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnFdBatchTestRequestList,
        rowTemplate: rowFdBatchTestRequestTemplate()
    };
    function rowFdBatchTestRequestTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowFDBatchTestRequestDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowFDBatchTestRequestDblClickComp = function (row) {
        $scope.uiID = row.entity.BatchTestReqMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.uiCode = row.entity.TestReqNo;
        $scope.TrialNo = row.entity.TrialNo;

        $scope.TestReqDate = $filter('FullDateTime')(row.entity.TestReqDate);
        //$scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        //$scope.TestReqTypeTxtSh = true;
        //$scope.TestReqTypeDrpSh = false;
        //$scope.TestReqTypeTxt = "TestReqType";
        //$scope.TestReqTypeDrp = "";
        $scope.frmFDBatchTestRequest.TestReqType = row.entity;

        $scope.TrialDuration = row.entity.TrialDuration;
        $scope.BatchNo = row.entity.BatchNo;
        $scope.BatchSize = row.entity.BatchSize;
        $scope.SampleDetails = row.entity.SampleDetails;
        $scope.SampleQty = row.entity.SampleQty;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.Remarks = row.entity.Remarks;
        $http({
            method: "post",
            url: MyApp.rootPath + "FDBatchTestRequest/GetFDBatchTestRequesDtl",
            datatype: "json",
            data: { batchTestReqMstID: $scope.uiID }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridTestParameterOptions.data = response.data;
            } else {
            }
        });
        $scope.GetDocinfo($scope.uiID);

        $scope.btnSaveValue = "Update";

        $('#FDBatchTestRequestModal').modal('hide');
    };

    $scope.Reset = function () {
        //$scope.RequisitionNoPlaceholder = "";
        //$scope.RequisitionNoClass = "";
        $scope.btnSaveValue = "Save";
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProjectNo = "";
        $scope.DosageName = "";
        $scope.GenericStrength = "";
        $scope.uiCode = "";
        $scope.TrialNo = "";
        $scope.TestReqDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.TestReqType = "";
        $scope.TrialDuration = "";
        $scope.BatchNo = "";
        $scope.BatchSize = "";
        $scope.SampleDetails = "";
        $scope.SampleQty = "";
        $scope.UnitMeasure = "";
        $scope.Remarks = "";
        $scope.UnitMeasureModal = "";

        $scope.frmFDBatchTestRequest.TestReqType = undefined;
        $scope.TestReq = [];
        //$scope.TestReqTypeTxtSh = false;
        //$scope.TestReqTypeDrpSh = true;
        //$scope.TestReqTypeTxt = "";
        //$scope.TestReqTypeDrp = "TestReqType";
        $scope.TrialNoPlaceholder = "";
        $scope.TrialNoClass = "";
        $scope.gridAllProjectOptions.data = [];
        $scope.gridFDBatchTestRequestOptions.data = [];
        $scope.gridDocOptions.data = [];
        $scope.gridTestParameterOptions.data = [];
        //angular.element("input[type='file']").val(null);
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };
});