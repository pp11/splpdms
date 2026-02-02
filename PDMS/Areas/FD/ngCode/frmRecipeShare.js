app.controller("RecipeShareCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(12);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //**************Search Recipe************

    $scope.GetRecipeShareList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "RecipeShare/GetRecipeShareList"
        }).then(function (response) {
            if (response.data != "") {
                $('#RecipeShareModal').modal('show');
                $scope.gridRecipeShareOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnRecipeShareList = [
        { name: 'FDRecipeID', displayName: "Recipe Share ID", visible: false},
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'PMDShareDate', displayName: "PMD Share Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'PMDDate', displayName: "Product Data Sheet From PMD", cellFilter: "FullDateTime", width: 120 },
        { name: 'TSDDate', displayName: "Technichal Data Sheet From TSD", cellFilter: "FullDateTime", width: 120 },
        { name: 'ARDDate', displayName: "Stability Report From ARD", cellFilter: "FullDateTime", width: 120 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }

    ];

    $scope.gridRecipeShareOptions = {
        enableFiltering: true,
        //  enableHorizontalScrollbar: true,
        //  enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnRecipeShareList,
        rowTemplate: rowRecipeShareTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridRecipeShareOptions = gridApi;
        }
    };

    function rowRecipeShareTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickRecipeShare(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickRecipeShare = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.FDRecipeID = row.entity.FDRecipeID;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.PMDDate = $filter('FullDateTime')(row.entity.PMDDate); 
        $scope.TSDDate = $filter('FullDateTime')(row.entity.TSDDate);
        $scope.ARDDate = $filter('FullDateTime')(row.entity.ARDDate);
        $scope.PMDShareDate = $filter('FullDateTime')(row.entity.PMDShareDate); 
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.FDRecipeID);
        $('#RecipeShareModal').modal('hide');
    };

    //************end of Gap Analysis Search******************

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "RecipeShare/GetProjectList"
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
        // enableHorizontalScrollbar: true,
        //  enableVerticalScrollbar: true,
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
        var startDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        var ConvertedStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        var pMDDate = new Date($scope.PMDDate.split("/").reverse().join("-"));
        var ConvertedPMDDate = (pMDDate.getMonth() + 1) + '/' + pMDDate.getDate() + '/' + pMDDate.getFullYear();

        var tSDDate = new Date($scope.TSDDate.split("/").reverse().join("-"));
        var ConvertedTSDDate = (tSDDate.getMonth() + 1) + '/' + tSDDate.getDate() + '/' + tSDDate.getFullYear();

        var aRDDate = new Date($scope.ARDDate.split("/").reverse().join("-"));
        var ConvertedARDDate = (aRDDate.getMonth() + 1) + '/' + aRDDate.getDate() + '/' + aRDDate.getFullYear();

        if ($scope.EndDate == undefined || $scope.EndDate == "") {
            var ConvertedEndDate = '';
        } else {
            var endDate = new Date($scope.EndDate.split("/").reverse().join("-"));
            var ConvertedEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
        }

        if ($scope.PMDShareDate == undefined || $scope.PMDShareDate == "") {
            var ConvertedShareDate = '';
        } else {
            var shareDate = new Date($scope.PMDShareDate.split("/").reverse().join("-"));
            var ConvertedShareDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
        }

        $scope.RecipeShareDB = {};
        $scope.RecipeShareDB.ProjectNo = $scope.ProjectNo;
        $scope.RecipeShareDB.Status = $scope.Status;
        $scope.RecipeShareDB.StartDate = ConvertedStartDate;
        $scope.RecipeShareDB.EndDate = ConvertedEndDate;
        $scope.RecipeShareDB.PMDShareDate = ConvertedShareDate;
        $scope.RecipeShareDB.PMDDate = ConvertedPMDDate;
        $scope.RecipeShareDB.TSDDate = ConvertedTSDDate;
        $scope.RecipeShareDB.ARDDate = ConvertedARDDate;
        $scope.RecipeShareDB.PreparedBy = $scope.PreparedBy;
        $scope.RecipeShareDB.Remarks = $scope.Remarks;
        $scope.RecipeShareDB.FDRecipeID = $scope.FDRecipeID;

        if ($scope.FDRecipeID == '' || typeof $scope.FDRecipeID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "RecipeShare/InsertRecipeShare",
                datatype: "json",
                data: { master: $scope.RecipeShareDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.FDRecipeID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "RecipeShare/UpdateRecipeShare",
                datatype: "json",
                data: { master: $scope.RecipeShareDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.FDRecipeID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    //$scope.CompanyCode = response.data.Code;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.FDRecipeID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.Status = "";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.PMDShareDate = "";
        $scope.PMDDate = "";
        $scope.TSDDate = "";
        $scope.ARDDate = "";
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
            var FolderName = 'RecipeShare';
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
        if ($scope.FDRecipeID == undefined || $scope.FDRecipeID =="") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.FDRecipeID;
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
                            //$scope.DocTrackNo = resposnse.TrackNo;
                            $scope.GetDocinfo($scope.FDRecipeID);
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmRecipeShare", TrackNo: TrackNo }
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