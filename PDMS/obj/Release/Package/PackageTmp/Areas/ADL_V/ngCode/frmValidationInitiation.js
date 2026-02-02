app.controller("ValidationInitiationCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(146);
    $scope.btnSaveValue = "Save";
    $scope.ValidationInitiationDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.isDisabled = false;
    var index = null;

    //**************Analytical Method Development************

    $scope.GetValidationInitiationList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ValidationInitiation/GetValidationInitiationList"
        }).then(function (response) {
            if (response.data != "") {
                $('#ValidationInitiationModal').modal('show');
                $scope.gridValidationInitiationOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnValidationInitiationList = [
        { name: 'InitiateNumberID', displayName: "Doc Collect ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'TaskType', displayName: "Task Type", width: 120 },
        { name: 'ValidationType', displayName: "Validation Type", width: 120 },
        { name: 'ProtocolNo', displayName: "Protocol No", width: 120 },
        { name: 'InitiationNo', displayName: "Initiation No", width: 120 },
        { name: 'NoRequestDate', displayName: "No Request Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'NoReceiveDate', displayName: "No Receive Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }
    ];

    $scope.gridValidationInitiationOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnValidationInitiationList,
        rowTemplate: rowValidationInitiationTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridValidationInitiationOptions = gridApi;
        }
    };

    function rowValidationInitiationTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickValidationInitiation(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickValidationInitiation = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.TaskType = row.entity.TaskType;
        $scope.ValidationType = row.entity.ValidationType;
        $scope.InitiateNumberID = row.entity.InitiateNumberID;
        $scope.NoRequestDate = $filter('FullDateTime')(row.entity.NoRequestDate);
        $scope.NoReceiveDate = $filter('FullDateTime')(row.entity.NoReceiveDate);
        $scope.ProtocolNo = row.entity.ProtocolNo;
        $scope.InitiationNo = row.entity.InitiationNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.InitiateNumberID);
        $('#ValidationInitiationModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ValidationInitiation/GetProjectList"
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
        { name: 'ApprovalDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100, visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 400 },
        { name: 'DosageName', displayName: "Dosage Form", width: 250 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 250 }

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

        var requestDate = new Date($scope.NoRequestDate.split("/").reverse().join("-"));
        var ConvertedrequestDate = (requestDate.getMonth() + 1) + '/' + requestDate.getDate() + '/' + requestDate.getFullYear();

        var receiveDate = new Date($scope.NoReceiveDate.split("/").reverse().join("-"));
        var ConvertedReceiveDate = (receiveDate.getMonth() + 1) + '/' + receiveDate.getDate() + '/' + receiveDate.getFullYear();

        $scope.ValidationInitiationDB = {};
        $scope.ValidationInitiationDB.ProjectNo = $scope.ProjectNo;
        $scope.ValidationInitiationDB.TaskType = $scope.TaskType;
        $scope.ValidationInitiationDB.ValidationType = $scope.ValidationType;
        $scope.ValidationInitiationDB.NoRequestDate = ConvertedrequestDate;
        $scope.ValidationInitiationDB.NoReceiveDate = ConvertedReceiveDate;
        $scope.ValidationInitiationDB.ProtocolNo = $scope.ProtocolNo;
        $scope.ValidationInitiationDB.InitiationNo = $scope.InitiationNo;
        $scope.ValidationInitiationDB.Remarks = $scope.Remarks;

        $scope.ValidationInitiationDB.InitiateNumberID = $scope.InitiateNumberID;

        if ($scope.InitiateNumberID == '' || typeof $scope.InitiateNumberID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "ValidationInitiation/InsertValidationInitiation",
                datatype: "json",
                data: { master: $scope.ValidationInitiationDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.InitiateNumberID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "ValidationInitiation/UpdateValidationInitiation",
                datatype: "json",
                data: { master: $scope.ValidationInitiationDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.InitiateNumberID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.InitiateNumberID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.TaskType = "";
        $scope.ValidationType = "";
        $scope.NoReceiveDate = "";
        $scope.NoRequestDate = "";
        $scope.ProtocolNo = "";
        $scope.InitiationNo = "";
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
            var FolderName = 'ValidationInitiation';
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
        if ($scope.InitiateNumberID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.InitiateNumberID;
        }
        var proposalNo = $("#" + ProposalNoTxtFldId).val();
        var DocName = $("#DocName").val();
        if (DocName === null || DocName === "") {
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
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&ProposalNo=' + proposalNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            //$scope.DocTrackNo = resposnse.TrackNo;
                            $scope.GetDocinfo($scope.InitiateNumberID);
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
            params: { ProposalNo: $scope.ProjectNo, FormName: "frmValidationInitiation", TrackNo: TrackNo }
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