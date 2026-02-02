app.controller("PpmPrepareApprovalCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(148);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Analytical Method Development************

    $scope.GetPpmPrepareApprovalList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PpmPrepareApproval/GetPpmPrepareApprovalList"
        }).then(function (response) {
            if (response.data != "") {
                $('#PpmPrepareApprovalModal').modal('show');
                $scope.gridPpmPrepareApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnPpmPrepareApprovalList = [
        { name: 'PpmPrepareID', displayName: "Ppm Prepare & Approval ID", visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: 80 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 250 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 150 },
        { name: 'StartDate', displayName: "Start Date", width: 100, cellFilter: "FullDateTime" },
        { name: 'EndDate', displayName: "End Date", width: 100, cellFilter: "FullDateTime" },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }
    ];

    $scope.gridPpmPrepareApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnPpmPrepareApprovalList,
        rowTemplate: rowPpmPrepareApprovalTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridPpmPrepareApprovalOptions = gridApi;
        }
    };

    function rowPpmPrepareApprovalTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickPpmPrepareApproval(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickPpmPrepareApproval = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.DosageForm = row.entity.DosageName;
        $scope.PpmPrepareID = row.entity.PpmPrepareID;
        $scope.PreparationDetails = row.entity.PreparationDetails;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.DGDAApprovalDate = $filter('FullDateTime')(row.entity.DGDAApprovalDate);
        $scope.DGDAComments = row.entity.DGDAComments;
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.PpmPrepareID);
        $('#PpmPrepareApprovalModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PpmPrepareApproval/GetProjectList"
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
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'ApprovedDate', displayName: "Approval Date", cellFilter: "FullDateTime", width: 100 },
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

        var ConvertedStartDate = null;
        var ConvertedEndDate = null;

        var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

        var startDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();
        var sdate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());

        var ApprovalDate = new Date($scope.ApprovalDate.split("/").reverse().join("-"));
        var ConvertedApprovalDate = (ApprovalDate.getMonth() + 1) + '/' + ApprovalDate.getDate() + '/' + ApprovalDate.getFullYear();
        var aDate = new Date(ApprovalDate.getFullYear(), ApprovalDate.getMonth(), ApprovalDate.getDate());

        if (aDate > todayDate) {
            toastr.warning("Approval Date  Cannot be Greater Than Current Date !");
            return false;
        }

        var dgdaAprovalDate = new Date($scope.DGDAApprovalDate.split("/").reverse().join("-"));
        var ConvertedDgdaApprovalDate = (dgdaAprovalDate.getMonth() + 1) + '/' + dgdaAprovalDate.getDate() + '/' + dgdaAprovalDate.getFullYear();
        var dgdaDate = new Date(dgdaAprovalDate.getFullYear(), dgdaAprovalDate.getMonth(), dgdaAprovalDate.getDate());

        if (dgdaDate > todayDate) {
            toastr.warning("DGDA Approval Date  Cannot be Greater Than Current Date !");
            return false;
        }

        if ($scope.EndDate == '' || typeof $scope.EndDate == 'undefined') {
            ConvertedEndDate = null;
            endDate = null;
        }
        else {
            var endDate = new Date($scope.EndDate.split("/").reverse().join("-"));
            ConvertedEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
            edate = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());

            if (startDate > endDate) {
                toastr.warning("Start Date  Cannot be Greater Than End Date !");
                return false;
            }

            if (edate > todayDate) {
                toastr.warning("End Date  Cannot be Greater Than current Date !");
                return false;
            }

            if (edate > dgdaDate) {
                toastr.warning("End Date Cannot be Greater Than DGDA Approval Date!");
                return false;
            }

            if (edate > aDate) {
                toastr.warning("End Date Cannot be Greater Than Approval Date!");
                return false;
            }
        }
        if (sdate > todayDate) {
            toastr.warning("Start Date  Cannot be Greater Than Current Date !");
            return false;
        }

        $scope.PpmPrepareApprovalDB = {};
        $scope.PpmPrepareApprovalDB.ProjectNo = $scope.ProjectNo;
        $scope.PpmPrepareApprovalDB.Department = $scope.frmPpmPrepareApproval.Department;
        $scope.PpmPrepareApprovalDB.PpmPrepareID = $scope.PpmPrepareID;
        $scope.PpmPrepareApprovalDB.PreparationDetails = $scope.PreparationDetails;
        $scope.PpmPrepareApprovalDB.StartDate = ConvertedStartDate;
        $scope.PpmPrepareApprovalDB.EndDate = ConvertedEndDate;
        $scope.PpmPrepareApprovalDB.ApprovalDate = ConvertedApprovalDate;
        $scope.PpmPrepareApprovalDB.DGDAApprovalDate = ConvertedDgdaApprovalDate;
        $scope.PpmPrepareApprovalDB.DGDAComments = $scope.DGDAComments;
        $scope.PpmPrepareApprovalDB.Remarks = $scope.Remarks;

        if ($scope.PpmPrepareID == '' || typeof $scope.PpmPrepareID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "PpmPrepareApproval/InsertPpmPrepareApproval",
                datatype: "json",
                data: { master: $scope.PpmPrepareApprovalDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.PpmPrepareID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "PpmPrepareApproval/UpdatePpmPrepareApproval",
                datatype: "json",
                data: { master: $scope.PpmPrepareApprovalDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.PpmPrepareID = response.data.ID;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.PpmPrepareID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.DGDAApprovalDate = "";
        $scope.ApprovalDate = "";
        $scope.PreparationDetails = "";
        $scope.Remarks = "";
        $scope.DGDAComments = "";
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
            var FolderName = 'PpmPrepareApproval';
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
        if ($scope.PpmPrepareID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.PpmPrepareID;
        }
        var DocName = $("#DocName").val();
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.PpmPrepareID;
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
            params: { PrNo: $scope.PpmPrepareID, FormName: "frmPpmPrepareApproval", TrackNo: $scope.PpmPrepareID }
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