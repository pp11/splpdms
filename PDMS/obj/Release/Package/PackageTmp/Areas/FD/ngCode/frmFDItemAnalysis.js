app.controller("FDItemAnalysisCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(13);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    var index = null;

    //*******Project List Detail************

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDItemAnalysis/GetProjectList"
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
        // enableVerticalScrollbar: true,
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

    //**********Search****************//

    $scope.GetFDItemAnalysisList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "FDItemAnalysis/GetFDItemAnalysisList"
        }).then(function (response) {
            if (response.data != "") {
                $('#FDItemAnalysisModal').modal('show');
                $scope.gridFDItemAnalysisOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    var columnFDItemAnalysisList = [
        { name: 'FDItemAnalysisID', displayName: "Analysis ID", visible: false  },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: 300 },
        { name: 'ItemTypeCode', displayName: "ItemTypeCode", width: 80, visible: false },
        { name: 'ItemTypeName', displayName: "Item Type", width: 100 },
        { name: 'ItemDetails', displayName: "Item Name", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 100 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 120 },
        { name: 'Remarks', displayName: "Remarks", width: 120, visible: false }

    ];

    $scope.gridFDItemAnalysisOptions = {
        enableFiltering: true,
        enableHorizontalScrollbar: true,
        enableVerticalScrollbar: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnFDItemAnalysisList,
        rowTemplate: rowFDItemAnalysisTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridFDItemAnalysisOptions = gridApi;
        }
    };

    function rowFDItemAnalysisTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickFDItemAnalysis(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickFDItemAnalysis = function (row) {
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.FDItemAnalysisID = row.entity.FDItemAnalysisID;
        $scope.StartTimeModal = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndTimeModal = $filter('FullDateTime')(row.entity.EndDate); //row.entity.EndDate;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.frmFDItemAnalysis.ItemType = row.entity;
        $scope.frmFDItemAnalysis.ItemDetails = row.entity;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.FDItemAnalysisID);
        $('#FDItemAnalysisModal').modal('hide');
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

        $scope.FDItemAnalysisDB = {};
        $scope.FDItemAnalysisDB.ProjectNo = $scope.ProjectNo;
        $scope.FDItemAnalysisDB.ItemTypeCode = $scope.frmFDItemAnalysis.ItemType.ItemTypeCode;
        $scope.FDItemAnalysisDB.ItemName = $scope.frmFDItemAnalysis.ItemDetails.ItemDetails;
        $scope.FDItemAnalysisDB.AnalysisBy = $scope.AnalysisBy;
        $scope.FDItemAnalysisDB.Status = $scope.Status;
        $scope.FDItemAnalysisDB.StartDate = ConvertedStartDate;
        $scope.FDItemAnalysisDB.EndDate = ConvertedEndDate;

        $scope.FDItemAnalysisDB.Remarks = $scope.Remarks;
        $scope.FDItemAnalysisDB.FDItemAnalysisID = $scope.FDItemAnalysisID;

        if ($scope.FDItemAnalysisID == '' || typeof $scope.FDItemAnalysisID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "FDItemAnalysis/InsertFDItemAnalysis",
                datatype: "json",
                data: { master: $scope.FDItemAnalysisDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.FDItemAnalysisID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "FDItemAnalysis/UpdateFDItemAnalysis",
                datatype: "json",
                data: { master: $scope.FDItemAnalysisDB, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.FDItemAnalysisID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                    //$scope.CompanyCode = response.data.Code;
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    $scope.Reset = function () {
        $scope.FDItemAnalysisID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageForm = "";
        $scope.TherapeuticClass = "";
        $scope.Status = "";
        $scope.frmFDItemAnalysis.ItemDetails = "";
        $scope.frmFDItemAnalysis.ItemType = "";
        $scope.StartTimeModal = "";
        $scope.EndTimeModal = "";
        $scope.MethodDevelopBy = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.FDItemAnalysisID = "";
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
            var FolderName = 'FDItemAnalysis';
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
        if ($scope.FDItemAnalysisID == undefined || $scope.FDItemAnalysisID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.FDItemAnalysisID;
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
                            $scope.GetDocinfo($scope.FDItemAnalysisID);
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
            params: { PrNo: $scope.ProjectNo, FormName: "frmFDItemAnalysis", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //if  ($scope.frmFDItemAnalysis.ItemType != '') {
    //    $scope.frmFDItemAnalysis.ItemDetails = "";
    //}

    //************************end of Docinfo*******************************************//

    $http({
        method: "GET",
        url: MyApp.rootPath + "ItemType/GetActiveItemTypeList"
    }).then(function (response) {
        $scope.ItemType = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetItemDetailsInfo = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "FDItemAnalysis/GetItemDetailsByItemTypeCode",
            datatype: "json",
            data: { ItemTypeCode: $scope.frmFDItemAnalysis.ItemType.ItemTypeCode, ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            $scope.TSDProjectWiseVendorInfoes = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });
    }
});