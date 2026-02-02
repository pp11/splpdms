app.controller("SendValidationTestRequestCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(143);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Analytical Method Development************

    $scope.GetSendValidationTestRequestList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendValidationTestRequest/GetSendValidationTestRequestList"
        }).then(function (response) {
            if (response.data != "") {
                $('#SendValidationTestRequestModal').modal('show');
                $scope.gridSendValidationTestRequestOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnSendValidationTestRequestList = [
        { name: 'ValidationReqID', displayName: "Validation Req ID",visible:false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'ValidateReqDate', displayName: "Validation Request Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'ValidationReqNo', displayName: "validation No", width: 120 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }

    ];

    $scope.gridSendValidationTestRequestOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnSendValidationTestRequestList,
        rowTemplate: rowSendValidationTestRequestTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridSendValidationTestRequestOptions = gridApi;
        }
    };

    function rowSendValidationTestRequestTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickSendValidationTestRequest(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickSendValidationTestRequest = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.ValidationReqID = row.entity.ValidationReqID;
        $scope.ValidateReqDate = $filter('FullDateTime')(row.entity.ValidateReqDate);
        $scope.ValidationReqNo = row.entity.ValidationReqNo; //row.entity.EndDate;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.ValidationReqID);
        $('#SendValidationTestRequestModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendValidationTestRequest/GetProjectList"
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProjectModal').modal('show');
                $scope.Reset();
                $scope.gridAllProjectOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 400 },
        { name: 'DosageName', displayName: "Dosage Form", width: 120 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 200 }

    ];

    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridAllProjectOptions = gridApi;
        }
    };

    function rowTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#AllProjectModal').modal('hide');
    };

    //************* end of Project  List**********************

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var ReqDate = new Date($scope.ValidateReqDate.split("/").reverse().join("-"));

        var ConvertedReqDate = (ReqDate.getMonth() + 1) + '/' + ReqDate.getDate() + '/' + ReqDate.getFullYear();

        var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

        var reqDate = new Date(ReqDate.getFullYear(), ReqDate.getMonth(), ReqDate.getDate());

        if (reqDate > todayDate) {
            toastr.warning("Request Date  Cannot be Greater Than Current Date !");
            return false;
        }

        $scope.SendValidationTestRequestDB = {};
        $scope.SendValidationTestRequestDB.ProjectNo = $scope.ProjectNo;
        $scope.SendValidationTestRequestDB.Status = $scope.Status;
        $scope.SendValidationTestRequestDB.ValidateReqDate = ConvertedReqDate;
        $scope.SendValidationTestRequestDB.ValidationReqNo = $scope.ValidationReqNo;
        $scope.SendValidationTestRequestDB.RequestBy = $scope.RequestBy;
        $scope.SendValidationTestRequestDB.Remarks = $scope.Remarks;
        $scope.SendValidationTestRequestDB.ValidationReqID = $scope.ValidationReqID;

        if ($scope.ValidationReqID == '' || typeof $scope.ValidationReqID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "SendValidationTestRequest/InsertSendValidationTestRequest",
                datatype: "json",
                data: { master: $scope.SendValidationTestRequestDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.ValidationReqID = response.data.ID;
                    $scope.ValidationReqNo = response.data.Code;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "SendValidationTestRequest/UpdateSendValidationTestRequest",
                datatype: "json",
                data: { master: $scope.SendValidationTestRequestDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.ValidationReqID = response.data.ID;
                    // $scope.ValidationReqNo = response.data.Code;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.ValidationReqID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.Status = "";
        $scope.ValidateReqDate = "";
        $scope.ValidationReqNo = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
    };

    //**************************Docinfo************************************//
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
            var FolderName = 'SendValidationTestRequest';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                 params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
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
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    }

    $scope.UploadDocument = function (FolderName, ProposalNoTxtFldId) {
        var trackNo = '';
        if ($scope.ValidationReqID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.ValidationReqID;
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
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&ProposalNo=' + proposalNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            //$scope.DocTrackNo = resposnse.TrackNo;
                            $scope.GetDocinfo($scope.ValidationReqID);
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
            params: { ProposalNo: $scope.ProjectNo, FormName: "frmSendValidationTestRequest", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //************************end of Docinfo*******************************************//
});