app.controller("TechnicalDataPrepareCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(92);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Analytical Method Development************

    $scope.GetTechnicalDataPrepareList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TechnicalDataPrepare/GetTechnicalDataPrepareList"
        }).then(function (response) {
            if (response.data != "") {
                $('#TechnicalDataPrepareModal').modal('show');
                $scope.gridTechnicalDataPrepareOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnTechnicalDataPrepareList = [
        { name: 'TechnicalDataPrepareID', displayName: "Technical Data Prepare ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'Type', displayName: "Type", width: 100 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }

    ];

    $scope.gridTechnicalDataPrepareOptions = {
        enableFiltering: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnTechnicalDataPrepareList,
        rowTemplate: rowTechnicalDataPrepareTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridTechnicalDataPrepareOptions = gridApi;
        }
    };

    function rowTechnicalDataPrepareTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickTechnicalDataPrepare(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickTechnicalDataPrepare = function (row) {
        $scope.Reset();
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.TechnicalDataPrepareID = row.entity.TechnicalDataPrepareID;
        $scope.StartTimeModal = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndTimeModal = $filter('FullDateTime')(row.entity.EndDate); //row.entity.EndDate;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Type = row.entity.Type;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.TechnicalDataPrepareID);
        $('#TechnicalDataPrepareModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "TechnicalDataPrepare/GetProjectList"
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

    $scope.GetCount = function () {
        // $http({
        //     method: "POST",
        //     url: MyApp.rootPath + "TechnicalDataPrepare/GetCount",
        //     datatype: "json",
        //     data: { ProjectNo: $scope.ProjectNo, TechDataType: $scope.Type }
        // }).then(function (response) {
        //     if (response.data.Code > 0) {
        //         toastr.error("Failed!");
        //     }
        // }
        //});

        $http({
            method: "POST",
            url: MyApp.rootPath + "TechnicalDataPrepare/GetCount",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo, TechDataType: $scope.Type }
        }).then(function (response) {
            if (response.data.Code > 0) {
                toastr.error("Technical Data is already entered for this Type!");
                //  $scope.btnSave.visible = false;
                $scope.btndis = false;
            } else {
                $scope.btndis = true;
            }
        });
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        var ConvertedStartDate = null;
        var ConvertedEndDate = null;

        var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

        var startDate = new Date($scope.StartTimeModal.split("/").reverse().join("-"));
        ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();
        var sdate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());

        if ($scope.EndTimeModal == '' || typeof $scope.EndTimeModal == 'undefined') {
            ConvertedEndDate = null;
            endDate = null;
        }
        else {
            var endDate = new Date($scope.EndTimeModal.split("/").reverse().join("-"));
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
        }
        if (sdate > todayDate) {
            toastr.warning("Start Date  Cannot be Greater Than Current Date !");
            return false;
        }

        $scope.TechnicalDataPrepareDB = {};
        $scope.TechnicalDataPrepareDB.ProjectNo = $scope.ProjectNo;
        $scope.TechnicalDataPrepareDB.Status = $scope.Status;
        $scope.TechnicalDataPrepareDB.StartDate = ConvertedStartDate;
        $scope.TechnicalDataPrepareDB.EndDate = ConvertedEndDate;
        $scope.TechnicalDataPrepareDB.PreparedBy = $scope.PreparedBy;
        $scope.TechnicalDataPrepareDB.Type = $scope.Type;
        $scope.TechnicalDataPrepareDB.Remarks = $scope.Remarks;
        $scope.TechnicalDataPrepareDB.TechnicalDataPrepareID = $scope.TechnicalDataPrepareID;

        if ($scope.TechnicalDataPrepareID == '' || typeof $scope.TechnicalDataPrepareID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "TechnicalDataPrepare/InsertTechnicalDataPrepare",
                datatype: "json",
                data: { master: $scope.TechnicalDataPrepareDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.TechnicalDataPrepareID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "TechnicalDataPrepare/UpdateTechnicalDataPrepare",
                datatype: "json",
                data: { master: $scope.TechnicalDataPrepareDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.TechnicalDataPrepareID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    //$scope.CompanyCode = response.data.Code;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.btndis = true;
        $scope.TechnicalDataPrepareID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.Status = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.Type = "";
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
            var FolderName = 'TechnicalDataPrepare';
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
        if ($scope.TechnicalDataPrepareID == "" || $scope.TechnicalDataPrepareID == undefined) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.TechnicalDataPrepareID;
        }

        var prNo = $scope.TechnicalDataPrepareID;
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        //var prNo = $("#" + MstrID).val();
        var prNo = $scope.TechnicalDataPrepareID;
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
            params: { PrNo: $scope.TechnicalDataPrepareID, FormName: "frmTechnicalDataPrepare", TrackNo: $scope.TechnicalDataPrepareID }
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