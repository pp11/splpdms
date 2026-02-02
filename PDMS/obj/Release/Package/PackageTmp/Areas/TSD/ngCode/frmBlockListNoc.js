app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(76);
    $scope.btnSaveValue = "Save";

    //*****************************Showing Project Data after Double Click*******************************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "BlockList/GetProjectList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#ProjectListModal').modal('show');
                $scope.gridProposalListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "250" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "220" }
    ];

    $scope.gridProposalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $('#ProjectListModal').modal('hide');
    };

    //*****************************Showing Requisition Data after Selecting Project*******************************//

    $scope.GetRequisitionList = function () {
        if ($scope.ProjectNo === "" || $scope.ProjectNo === undefined) {
            toastr.warning("Please Select Project Information");
            return false;
        }
        $http({
            method: "POST",
            url: MyApp.rootPath + "BlockList/GetRequisitionList",
            data: { projNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#RequisitionInfoModal').modal('show');
                $scope.gridRequisitionInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnRequisitionList = [
        { name: 'RequisitionNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "130" },
        { name: 'FinalizeNo', displayName: "Finalize Req. No", width: "150" },
        { name: 'FinalizeDate', cellFilter: "FullDateTime", displayName: "Finalize Date", width: "130" },
        { name: 'ItemTypeName', displayName: "Item Type", width: "150" },
        { name: 'ItemName', displayName: "Item Name", width: "160" },
        { name: 'UnitMeasure', visible: false },
        { name: 'Specification', visible: false },
        { name: 'MOQ', visible: false },
        { name: 'Qty', visible: false },
        { name: 'ItemTypeCode', visible: false }
    ];

    $scope.gridRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        // enableHorizontalScrollbar: true,
        // enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnRequisitionList,
        rowTemplate: rowTemplateReq()
    };

    function rowTemplateReq() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompRequisition(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompRequisition = function (row) {
        $scope.uiID = "";
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);

        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.MOQ = row.entity.MOQ;
        $scope.Qty = row.entity.Qty;
        $scope.ItemName = row.entity.ItemName;
        $scope.Specification = row.entity.Specification;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.BlNocNo = "";
        $scope.BlNocDate = "";
        $scope.Remarks = "";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.btnSaveValue = "Save";
        $('#RequisitionInfoModal').modal('hide');
    };

    $scope.GetBlockListNocList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "BlockList/GetBlockListNocList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#BlockListNocModal').modal('show');
                $scope.gridBlockListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnBlockListList = [
        { name: 'BlockListNocID', displayName: "BlockListNocID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "100" },
        { name: 'DosageName', displayName: "Dosage Form", width: "100" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionDate', cellFilter: "FullDateTime", displayName: "Requisition Date", width: "130" },
        { name: 'FinalizeNo', displayName: "FinalizeNo Type", width: "150" },
        { name: 'FinalizeDate', cellFilter: "FullDateTime", displayName: "Finalize Date ", width: "160" },
        { name: 'ItemTypeCode', visible: false },
        { name: 'ItemName', displayName: "Item Name ", width: "160" },
        { name: 'ItemTypeName', displayName: "Item Type Name ", width: "160" },
        { name: 'BlNocNo', displayName: "BL / NOC No ", width: "160" },
        { name: 'BlNocDate', cellFilter: "FullDateTime", displayName: "BL / NOC Date ", width: "160" },
        { name: 'UnitMeasure', visible: false },
        { name: 'Specification', visible: false },
        { name: 'MOQ', visible: false },
        { name: 'Remarks', visible: false }
    ];

    $scope.gridBlockListOptions = {
        enableFiltering: true,
        enableSorting: true,
        // enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnBlockListList,
        rowTemplate: rowTemplateBlockList()
    };

    function rowTemplateBlockList() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompBlockList(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompBlockList = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.BlockListNocID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.BlNocNo = row.entity.BlNocNo;
        $scope.BlNocDate = $filter('FullDateTime')(row.entity.BlNocDate);
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.Specification = row.entity.Specification;
        $scope.MOQ = row.entity.MOQ;
        $scope.Remarks = row.entity.Remarks;
        $scope.btnSaveValue = "Update";
        $scope.GetDocinfo($scope.uiID);
        $('#BlockListNocModal').modal('hide');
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
    };

    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
                '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
    };

    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Remove?");
        if (r) {
            var FolderName = 'TSDProjectWiseVendorInformation';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message !== " ") {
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
    };

    $scope.UploadDocument = function (FolderName, PrNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID === undefined || $scope.uiID === "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var prNo = $("#" + PrNoTxtFldId).val();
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
        if (!regex.test(name)) {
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
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + prNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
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

    $scope.GetDocinfo = function (TrackNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.ProjectNo, FormName: "frmBlockListNoc", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();
        var fDate = new Date($scope.FinalizeDate.split("/").reverse().join("-"));
        var finalizeDate = (fDate.getMonth() + 1) + '/' + fDate.getDate() + '/' + fDate.getFullYear();
        var bDate = new Date($scope.BlNocDate.split("/").reverse().join("-"));
        var blNocDate = (bDate.getMonth() + 1) + '/' + bDate.getDate() + '/' + bDate.getFullYear();

        $scope.BlockListNocInfo = {};
        $scope.BlockListNocInfo.BlockListNocID = $scope.uiID;
        $scope.BlockListNocInfo.ProjectNo = $scope.ProjectNo;
        $scope.BlockListNocInfo.RequisitionNo = $scope.RequisitionNo;

        $scope.BlockListNocInfo.RequisitionDate = requisitionDate;

        $scope.BlockListNocInfo.FinalizeNo = $scope.FinalizeNo;
        $scope.BlockListNocInfo.FinalizeDate = finalizeDate;
        $scope.BlockListNocInfo.ItemTypeCode = $scope.ItemTypeCode;
        $scope.BlockListNocInfo.ItemName = $scope.ItemName;
        $scope.BlockListNocInfo.BlNocNo = $scope.BlNocNo;
        $scope.BlockListNocInfo.BlNocDate = blNocDate;
        $scope.BlockListNocInfo.Remarks = $scope.Remarks;
        $scope.BlockListNocInfo.MOQ = $scope.MOQ;
        $scope.BlockListNocInfo.UnitMeasure = $scope.UnitMeasure;

        $http({
            method: "post",
            url: MyApp.rootPath + "BlockList/InsertOrUpdateBlockList",
            datatype: "json",
            data: { blockListNocInfoDb: $scope.BlockListNocInfo, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
                //$scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.uiID = "";
        $scope.DosageName = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.FinalizeNo = "";
        $scope.FinalizeDate = "";

        $scope.ItemTypeName = "";
        $scope.ItemName = "";
        $scope.BlNocNo = "";
        $scope.Specification = "";
        $scope.BlNocDate = "";
        $scope.MOQ = "";
        $scope.UnitMeasure = "";
        $scope.Remarks = "";
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.btnSaveValue = "Save";
    };
});