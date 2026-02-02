app.controller("SendDocToRAFCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(89);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Search Recipe************

    $scope.GetSendDocToRAFList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendDocToRAF/GetSendDocToRAFList"
        }).then(function (response) {
            if (response.data != "") {
                $('#SendDocToRAFModal').modal('show');
                $scope.gridSendDocToRAFOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnSendDocToRAFList = [
        { name: 'DocSendID', displayName: "Doc Send ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'StabilityProtocolShareDate', displayName: "Stability Protocol Share Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'StabilityDateShareDate', displayName: "Stability Date Share Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'ValidateDocShareDate', displayName: "Others Doc Share Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }

    ];

    $scope.gridSendDocToRAFOptions = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnSendDocToRAFList,
        rowTemplate: rowSendDocToRAFTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridSendDocToRAFOptions = gridApi;
        }
    };

    function rowSendDocToRAFTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickSendDocToRAF(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickSendDocToRAF = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.DocSendID = row.entity.DocSendID;
        $scope.StabilityProtocolShareDate = $filter('FullDateTime')(row.entity.StabilityProtocolShareDate);
        $scope.StabilityDateShareDate = $filter('FullDateTime')(row.entity.StabilityDateShareDate);
        $scope.ValidateDocShareDate = $filter('FullDateTime')(row.entity.ValidateDocShareDate); //row.entity.EndDate;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.DocSendID);
        $('#SendDocToRAFModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "SendDocToRAF/GetProjectList"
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
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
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
        var protocolShareDate = new Date($scope.StabilityProtocolShareDate.split("/").reverse().join("-"));
        var ConvertedprotocolShareDate = (protocolShareDate.getMonth() + 1) + '/' + protocolShareDate.getDate() + '/' + protocolShareDate.getFullYear();

        var dataShareDate = new Date($scope.StabilityDateShareDate.split("/").reverse().join("-"));
        var ConverteddataShareDate = (dataShareDate.getMonth() + 1) + '/' + dataShareDate.getDate() + '/' + dataShareDate.getFullYear();

        var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
        var pdate = new Date(protocolShareDate.getFullYear(), protocolShareDate.getMonth(), protocolShareDate.getDate());
        var ddate = new Date(dataShareDate.getFullYear(), dataShareDate.getMonth(), dataShareDate.getDate());

        if (pdate > todayDate) {
            toastr.warning("Protocol Share Date  Cannot be Greater Than Current Date !");
            return false;
        }

        if (ddate > todayDate) {
            toastr.warning("Stability Data Share Date  Cannot be Greater Than Current Date !");
            return false;
        }

        var ConvertedotherDocshareDate = null;
        var otherDocshareDate = null;

        if ($scope.ValidateDocShareDate == '' || typeof $scope.ValidateDocShareDate == 'undefined') {
            ConvertedotherDocshareDate = null;
            otherDocshareDate = null;
        }
        else {
            otherDocshareDate = new Date($scope.ValidateDocShareDate.split("/").reverse().join("-"));
            ConvertedotherDocshareDate = (otherDocshareDate.getMonth() + 1) + '/' + otherDocshareDate.getDate() + '/' + otherDocshareDate.getFullYear();
            var vdate = new Date(otherDocshareDate.getFullYear(), otherDocshareDate.getMonth(), otherDocshareDate.getDate());

            if (vdate > todayDate) {
                toastr.warning("Others Data Share Date  Cannot be Greater Than Current Date !");
                return false;
            }

            var Con
        }

        $scope.SendDocToRAFDB = {};
        $scope.SendDocToRAFDB.ProjectNo = $scope.ProjectNo;
        $scope.SendDocToRAFDB.Status = $scope.Status;
        $scope.SendDocToRAFDB.StabilityProtocolShareDate = ConvertedprotocolShareDate;
        $scope.SendDocToRAFDB.StabilityDateShareDate = ConverteddataShareDate;
        $scope.SendDocToRAFDB.ValidateDocShareDate = ConvertedotherDocshareDate;
        $scope.SendDocToRAFDB.ShareBy = $scope.ShareBy;
        $scope.SendDocToRAFDB.Remarks = $scope.Remarks;
        $scope.SendDocToRAFDB.DocSendID = $scope.DocSendID;

        if ($scope.DocSendID == '' || typeof $scope.DocSendID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "SendDocToRAF/InsertSendDocToRAF",
                datatype: "json",
                data: { master: $scope.SendDocToRAFDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.DocSendID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "SendDocToRAF/UpdateSendDocToRAF",
                datatype: "json",
                data: { master: $scope.SendDocToRAFDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.DocSendID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    //$scope.CompanyCode = response.data.Code;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.DocSendID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.Status = "";
        $scope.StabilityProtocolShareDate = "";
        $scope.StabilityDateShareDate = "";
        $scope.ValidateDocShareDate = "";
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
        { name: 'PrNo', displayName: "Pr No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: 'DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "200" },
        { name: 'ViewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        { name: 'DeleteAction', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200" }
    ];

    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
        //rowTemplate: rowDocument()
    };

    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var win = window.open();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }

    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
            '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }

    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Delete?");
        if (r) {
            var FolderName = 'SendDocToRAF';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var PrNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: PrNo }
            }).then(function (response) {
                if (response.data.Message !== " ") {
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

    $scope.UploadDocument = function (FolderName, MstrID) {
        var trackNo = '';
        if ($scope.DocSendID == "" || $scope.DocSendID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.DocSendID;
        }
        var prNo = $scope.DocSendID;

        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.DocSendID;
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
        //var myID = 3; //uncomment this to make sure the ajax URL works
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
                            $scope.GetDocinfo();
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] === "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };

    $scope.GetDocinfo = function () {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.DocSendID, FormName: "frmSendDocToRAF", TrackNo: $scope.DocSendID }
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //************************end of Docinfo*******************************************//
});