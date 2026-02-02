app.controller("ItemMethodFinalizeCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(125);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.isDisable = false;

    var index = null;

    //Project
    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ItemMethodFinalize/GetProjectList",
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

        { name: 'ProjectNo', displayName: "Project No", width: 180 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 500 },
        { name: 'DosageName', displayName: "Dosage Form", width: 200 },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: 200 }
    ];
    $scope.gridProjectListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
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
        $scope.TherapeuticClass = row.entity.TherapeuticName;
        $('#ProjectListModal').modal('hide');
    };

    //Item List
    $scope.GetItemList = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "ItemMethodFinalize/GetItemList",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data != "") {
                $('#ItemListModal').modal('show');
                $scope.gridItemListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }
    var columnItemList = [
        { name: 'ItemName', displayName: "Item Name", width: 500 },
        { name: 'ItemTypeCode', displayName: "Type code", width: 80, visible: false },
        { name: 'ItemTypeName', displayName: "Item Type", width: 200 },
        { name: 'QAControlNo', displayName: "QA Control No", width: 200 },
        { name: 'TrialNo', displayName: "Trial No", width: 200 },

    ];
    $scope.gridItemListOptions = {
        enableFiltering: true,
        enableSorting: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnItemList,
        rowTemplate: rowItemTemplate(),
        onRegisterApi: function (gridApi) {
            $scope.gridItemListOptions = gridApi;
        }
    };
    function rowItemTemplate() {
        return '<div ng-dblclick="grid.appScope.rowDblClickItem(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickItem = function (row) {
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.QAControlNo = row.entity.QAControlNo;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.uiID = "";
        $scope.ApprovedDate = "";
        $scope.TransferDate = "";
        $scope.FinalizeStatus = "Complete";
        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.Remarks = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);

        $scope.isDisable = false;
        $('#ItemListModal').modal('hide');
    };

    //Save Data
    $scope.SaveData = function () {
        var startDate = new Date($scope.StartDate.split("/").reverse().join("-"));
        var cStartDate = (startDate.getMonth() + 1) + '/' + startDate.getDate() + '/' + startDate.getFullYear();

        if ($scope.EndDate == undefined || $scope.EndDate == "") {
            var cEndDate = '';
        } else {
            var endDate = new Date($scope.EndDate.split("/").reverse().join("-"));
            var cEndDate = (endDate.getMonth() + 1) + '/' + endDate.getDate() + '/' + endDate.getFullYear();
        }

        if ($scope.ApprovedDate == undefined || $scope.ApprovedDate == "") {
            var cApprovedDate = '';
        } else {
            var approvedDate = new Date($scope.ApprovedDate.split("/").reverse().join("-"));
            var cApprovedDate = (approvedDate.getMonth() + 1) + '/' + approvedDate.getDate() + '/' + approvedDate.getFullYear();
        }

        if ($scope.TransferDate == undefined || $scope.TransferDate == "") {
            var cTransferDate = '';
        } else {
            var transferDate = new Date($scope.TransferDate.split("/").reverse().join("-"));
            var cTransferDate = (transferDate.getMonth() + 1) + '/' + transferDate.getDate() + '/' + transferDate.getFullYear();
        }

        $scope.SaveDb = {};
        $scope.SaveDb.FinalizeID = $scope.uiID;
        $scope.SaveDb.ProjectNo = $scope.ProjectNo;
        $scope.SaveDb.QAControlNo = $scope.QAControlNo;
        $scope.SaveDb.ItemTypeCode = $scope.ItemTypeCode;
        $scope.SaveDb.ItemName = $scope.ItemName;
        $scope.SaveDb.TrialNo = $scope.TrialNo;
        $scope.SaveDb.StartDate = cStartDate;
        $scope.SaveDb.EndDate = cEndDate;
        $scope.SaveDb.FinalizeStatus = $scope.FinalizeStatus;
        $scope.SaveDb.ApprovedDate = cApprovedDate;
        $scope.SaveDb.TransferDate = cTransferDate;
        $scope.SaveDb.Remarks = $scope.Remarks;

        if ($scope.uiID == '' || typeof $scope.uiID == 'undefined') {
            $http({
                method: "post",
                url: MyApp.rootPath + "ItemMethodFinalize/InsertData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        } else {
            $http({
                method: "post",
                url: MyApp.rootPath + "ItemMethodFinalize/UpdateData",
                datatype: "json",
                data: { master: $scope.SaveDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
            }).then(function (response) {
                if (response.data.Status == "Yes") {
                    OperationMsg(response.data.Mode);
                    $scope.uiID = response.data.ID;
                    $scope.btnSaveValue = "Update";
                } else {
                    toastr.error("Failed!");
                }
            });
        }
    };

    //Search
    $scope.SearchData = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "ItemMethodFinalize/SearchData"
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
        { name: 'FinalizeID', displayName: "ID", visible: false },
        { name: 'Department', displayName: "Department", width: 100 },
        { name: 'ProjectNo', displayName: "Project No", width: 100 },
        { name: 'GenericStrength', displayName: "Generic Name & Strength", width: 300 },
        { name: 'DosageName', displayName: "Dosage Form", width: 100 },
        { name: 'TherapeuticName', displayName: "Therapeutic Classs", width: 100 },
        { name: 'QAControlNo', displayName: "QAControl No", width: 100 },
        { name: 'ItemTypeCode', displayName: "ItemType Code", visible: false },
        { name: 'ItemTypeName', displayName: "ItemType Name", visible: false },
        { name: 'ItemName', displayName: "Item Name", width: 100 },
        { name: 'TrialNo', displayName: "Trial No", width: 100 },
        { name: 'FinalizeStatus', displayName: "Finalize Status", width: 100 },
        { name: 'StartDate', displayName: "Start Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'EndDate', displayName: "End Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'ApprovedDate', displayName: "Approved Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'TransferDate', displayName: "Transfer Date", cellFilter: "FullDateTime", width: 100 },
        { name: 'Remarks', displayName: "Remarks", width: 300 },
        { name: 'ApprovedBy', displayName: "Approved By", visible: false },
        { name: 'FinalizeBy', displayName: "Finalize By", visible: false },
        { name: 'ValidationID', displayName: "ValidationID", visible: false }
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
        $scope.uiID = row.entity.FinalizeID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.TherapeuticClasss = row.entity.TherapeuticName;
        $scope.QAControlNo = row.entity.QAControlNo;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemName = row.entity.ItemName;
        $scope.TrialNo = row.entity.TrialNo;
        $scope.FinalizeStatus = row.entity.FinalizeStatus;
        $scope.StartDate = $filter('FullDateTime')(row.entity.StartDate);
        $scope.EndDate = $filter('FullDateTime')(row.entity.EndDate);
        $scope.ApprovedDate = $filter('FullDateTime')(row.entity.ApprovedDate);
        $scope.TransferDate = $filter('FullDateTime')(row.entity.TransferDate);
        $scope.ApprovedBy = row.entity.ApprovedBy;
        $scope.FinalizeBy = row.entity.FinalizeBy;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.uiID);
        $('#SearchModal').modal('hide');

        if (row.entity.ValidationID === "" || row.entity.ValidationID === undefined || row.entity.ValidationID === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
    };

    //Reset Data
    $scope.ResetData = function () {
        $scope.FinalizeID = "";
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.GenericStrength = "";
        $scope.TherapeuticClass = "";

        $scope.QAControlNo = "";
        $scope.ItemTypeCode = "";
        $scope.ItemTypeName = "";
        $scope.ItemName = "";
        $scope.TrialNo = "";

        $scope.ApprovedBy = "";
        $scope.ApprovedDate = "";
        $scope.TransferDate = "";

        $scope.FinalizeStatus = "Complete";

        $scope.StartDate = "";
        $scope.EndDate = "";
        $scope.Remarks = "";
        $scope.FinalizeBy = "";
        $scope.btnSaveValue = "Save";
        $scope.gridDocOptions.data = [];
        $scope.DocName = "";
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);

        $scope.isDisable = false;
    };

    /// Documents upload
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
            var FolderName = ' ItemMethodFinalize';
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
                PrNo: $scope.ProjectNo, FormName: "frmItemMethodFinalize", TrackNo: TrackNo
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