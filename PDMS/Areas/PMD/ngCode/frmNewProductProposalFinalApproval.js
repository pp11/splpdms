app.controller("NewProductProposalFinalApprovalCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(49);
    $timeout(function () {
        $scope.EventPerm($scope.frmNewProductProposalFinalApproval.Department == "PMD" ? 49 : $scope.frmNewProductProposalFinalApproval.Department == "IMD" ? 208 : 0);
    }, 10);

    $scope.btnSaveValue = "Save";
    $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    $scope.ApprovalDatebyCoordinator = $.datepicker.formatDate('dd/mm/yy', new Date());

    $scope.GetNewProductProposalFinalApprovalList = function() {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposalFinalApproval/GetNewProductProposalFinalApprovalList",
            params: { department: $scope.frmNewProductProposalFinalApproval.Department }
        }).then(function(response) {
                if (response.data != "") {
                    $('#NewProductProposalFinalApprovalModal').modal('show');
                    $scope.gridNewProductProposalFinalApprovalOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
            function() {
                toastr.warning("Error Occurred");
            });
    };

    $scope.GetExistingProjectFilnalApprovalList = function() {
        $http({
            method: "GET",
            url: MyApp.rootPath + "NewProductProposalFinalApproval/GetExistingProductProposalFinalApprovalList",
            params: { department: $scope.frmNewProductProposalFinalApproval.Department }
        }).then(function(response) {
                if (response.data != "") {
                    $('#ExistingProjectApprovalModal').modal('show');
                    $scope.gridExistingProjectApprovalListOptions.data = response.data;
                } else {
                    toastr.warning("No Data Found!");
                }
            },
            function() {
                toastr.warning("Error Occurred");
            });
    };

    //$scope.GetExistingProjectApprovalList = function () {
    //    $http({
    //        method: "GET",
    //        url: MyApp.rootPath + "NewProductProposalFinalApproval/GetExistingProjectApprovalList"
    //    }).then(function (response) {
    //        if (response.data != "") {
    //            $('#ExistingProjectApprovalModal').modal('show');
    //            $scope.gridExistingProjectApprovalListOptions.data = response.data;
    //        } else {
    //            toastr.warning("No Data Found!");
    //        }
    //    },
    //        function () {
    //            toastr.warning("Error Occurred");
    //        });

    //}

    //$scope.GetUnitByCompanyProposalNo = function () {
    //    $scope.frmNewProductProposalFinalApproval.UnitCode = undefined;
    //    $http({
    //        method: "POST",
    //        url: MyApp.rootPath + "CompUnitInfo/GetUnitByCompanyProposalNo",
    //        data: { CompanyCode: $scope.frmNewProductProposalFinalApproval.Company.CompanyCode, ProposalNo: $scope.ProposalNo }
    //    }).then(function (response) {
    //        if (response.data != "") {
    //            $scope.CompanyUnits = response.data;
    //        } else {
    //            $scope.CompanyUnits = [];
    //            toastr.warning("No Data Found!");
    //        }
    //    }, function () {
    //        toastr.warning("Error Occurred!");
    //    });
    //};

    var columnNewProductProposalFinalApprovalList = [

        { name: 'ProposalApprovalMstID', displayName: "ProposalApprovalMstID", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'ProjectNo', displayName: "Project No", width: "90" },
        //{ name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'MfrStatus', displayName: "Mfr Status", visible: false },

        { name: 'Indication', displayName: "Indication", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'Username', displayName: "Username", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", visible: false }
        //{ name: 'ApprovalStatus', displayName: "ApprovalStatus", visible: false },
        //{ name: 'Remarks', displayName: "Username", visible: false },
        //{ name: 'ApprovalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", visible: false }

    ];

    $scope.gridNewProductProposalFinalApprovalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnNewProductProposalFinalApprovalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalApprovalMstID;

        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        //$scope.uiCode = row.entity.ProposalNo;
        //$scope.NewProposalDateApprovbyCoordinator = $filter('FullDateTime')(row.entity.ProposalDate);
        //$scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.MfrStatus = row.entity.MfrStatus;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.InitiatedBy = row.entity.Username;
        $scope.InitiatedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $scope.ApprovalStatus = row.entity.ApprovalStatus;
        $scope.Comments = row.entity.Remarks;
        //if (row.entity.ApprovalDate!=undefined) {
        $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.ApprovalStatus = "";

        //}

        $http({
            method: "POST",
            url: MyApp.rootPath + "NewProductProposalFinalApproval/GetNewProductProposalRecommendList",
            data: { ProposalApprovalMstID: $scope.uiID }
        }).then(function (response) {
            $scope.gridNewProductProposalRecommendationOptions.data = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "CompUnitInfo/GetActiveCompUnitInfoByProposalNo",
        //    data: { ProposalNo: $scope.ProposalNo }
        //}).then(function (response) {
        //    $scope.CompanyUnits = response.data;
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $('#NewProductProposalFinalApprovalModal').modal('hide');
    };

    var columnExistingProductProposalFinalApprovalList = [

        { name: 'ProposalApprovalMstID', displayName: "ProposalApprovalMstID", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'ProjectNo', displayName: "Project No", width: "90" },
        //{ name: 'ProposalID', displayName: "ProposalID", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "250" },
        { name: 'MfrStatus', displayName: "Mfr Status", visible: false },

        { name: 'Indication', displayName: "Indication", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'ProposedBy', displayName: "ProposedBy", visible: false },
        { name: 'Username', displayName: "Username", visible: false },
        { name: 'ProposalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", visible: false },
        { name: 'ApprovalStatus', displayName: "Approval Status", width: "150" },
        { name: 'Remarks', displayName: "Username", visible: false },
        { name: 'ApprovalDate', displayName: "Proposal Date", cellFilter: "FullDateTime", visible: false }

    ];

    $scope.gridExistingProjectApprovalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnExistingProductProposalFinalApprovalList,
        rowTemplate: rowExistingTemplate()
    };

    function rowExistingTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowExistingDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowExistingDblClickComp = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ProposalApprovalMstID;
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        //$scope.uiCode = row.entity.ProposalNo;
        //$scope.NewProposalDateApprovbyCoordinator = $filter('FullDateTime')(row.entity.ProposalDate);
        //$scope.NatureOfProduct = row.entity.ProductNatureName;
        $scope.MfrStatus = row.entity.MfrStatus;
        $scope.TherapeuticClass = row.entity.TherapeuticName;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.Indication = row.entity.Indication;
        $scope.DosageForm = row.entity.DosageName;

        $scope.InitiatedBy = row.entity.Username;
        $scope.InitiatedDate = $filter('FullDateTime')(row.entity.ProposalDate);

        $scope.GetDocinfo($scope.uiID);

        $scope.ApprovalStatus = row.entity.ApprovalStatus;
        $scope.Comments = row.entity.Remarks;
        //if (row.entity.ApprovalDate!=undefined) {
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        //}

        $http({
            method: "POST",
            url: MyApp.rootPath + "NewProductProposalFinalApproval/GetNewProductProposalRecommendList",
            data: { ProposalApprovalMstID: $scope.uiID }
        }).then(function (response) {
            $scope.gridNewProductProposalRecommendationOptions.data = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "CompUnitInfo/GetActiveCompUnitInfoByProposalNo",
        //    data: { ProposalNo: $scope.ProposalNo }
        //}).then(function (response) {
        //    $scope.CompanyUnits = response.data;
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $('#ExistingProjectApprovalModal').modal('hide');
    };

    var columnNewProductProposalRecommendationList = [

        { name: 'DepartmentName', displayName: "Department Name", width: "200" },
        { name: 'Comments', displayName: "Comment", width: "500" },
        { name: 'Username', displayName: "Name", width: "200" },
        { name: 'RecommedDate', displayName: "Date", cellFilter: "FullDateTime", width: "150" }

    ];

    $scope.gridNewProductProposalRecommendationOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnNewProductProposalRecommendationList
        //rowTemplate: rowTemplateRecommend()
    };

    //function rowTemplateRecommend() {
    //    return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickRecommend(row)" >' +
    //        '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    //}
    //$scope.rowDblClickRecommend = function (row) {
    //    $scope.ProposalNo = row.entity.ProposalNo;
    //    $scope.ProjectNo = row.entity.ProjectNo;
    //    // $scope.NewProposalDateApprovbyCoordinator = $filter('FullDateTime')(row.entity.ProposalDate);
    //    //$scope.NatureOfProduct = row.entity.ProductNatureName;
    //    $scope.MfrStatus = row.entity.MfrStatus;
    //    $scope.TherapeuticClass = row.entity.TherapeuticName;

    //    $scope.GenericStrength = row.entity.GenericStrength;
    //    $scope.Indication = row.entity.Indication;
    //    $scope.DosageForm = row.entity.DosageName;

    //    $scope.InitiatedBy = row.entity.Username;
    //    $scope.InitiatedDate = $filter('FullDateTime')(row.entity.ProposalDate);

    //    $scope.frmNewProductProposalFinalApproval.Company = row.entity;
    //    $scope.frmNewProductProposalFinalApproval.CompanyUnit = row.entity;

    //    $scope.ApprovalStatus = row.entity.ApprovalStatus;

    //    $scope.RecommedDate = $filter('FullDateTime')(row.entity.RecommedDate);

    //    $scope.Comments = row.entity.Comments;

    //    $('#ExistingProjectApprovalModal').modal('hide');
    //};

    $scope.SaveData = function () {
        $scope.projectApprovalMst = {};
        $scope.projectApprovalMst.ProposalApprovalMstID = $scope.uiID;
        $scope.projectApprovalMst.Department = $scope.frmNewProductProposalFinalApproval.Department;
        //$scope.projectApprovalMst.ProposalNo = $scope.ProposalNo;
        //$scope.projectApprovalMst.ProjectNo = $scope.ProjectNo;
        //$scope.projectApprovalMst.CompanyCode = $scope.frmNewProductProposalFinalApproval.Company.CompanyCode;
        //$scope.projectApprovalMst.CompUnitCode = $scope.frmNewProductProposalFinalApproval.CompanyUnit.CompUnitCode;

        //$scope.projectApprovalDtl = {};
        $scope.projectApprovalMst.ApprovalStatus = $scope.ApprovalStatus;
        $scope.projectApprovalMst.Remarks = $scope.Comments;
        $scope.projectApprovalMst.ApprovalDate = $scope.ApprovalDate;
        // $scope.projectApprovalMst.ProposalNo = $scope.ProposalNo;

        $http({
            method: "post",
            url: MyApp.rootPath + "NewProductProposalFinalApproval/InsertOrUpdateProductProposalFinalApproval",
            datatype: "json",
            data: { projectApprovalMst: $scope.projectApprovalMst, formName: $scope.FormTitle, deptName: $scope.MenuName, projectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.ProjectNo = "";
        //$scope.NewProductProposalFinalApproval = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.NatureOfProduct = undefined;
        $scope.TherapeuticClass = undefined;

        $scope.GenericStrength = "";
        $scope.Indication = "";
        $scope.DosageForm = undefined;

        $scope.PackSize = undefined;
        $scope.RouteOfAdministration = undefined;
        $scope.Packaging = undefined;

        $scope.TentativePriceRange = "";
        $scope.Reference = "";
        $scope.UnitSalesMonth = "";

        $scope.UnitSalesYear = "";
        $scope.ValueSalesYear = "";
        $scope.Remarks = "";
        $scope.Comments = "";
        $scope.InitiatedBy = "";
        $scope.InitiatedDate = "";
        $scope.ApprovalStatus = "";
        $scope.gridNewProductProposalRecommendationOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.gridDocOptions.data = [];

        // $scope.gridReferenceProductOptions.data = [];
        //$scope.gridExistingProductOptions.data = [];
    };



    //*****************Document Upload************

    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Proposal No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'Size', displayName: "Size", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: ' DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "200" },
        { name: ' viewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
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
        //rowTemplate: rowDocument()
    };
    $scope.viewgridDocOptions = function(row) {
        var src = row.entity.FilePath;
        var win = window.open(src, '_blank');
        win.focus();
    };

    $scope.downloadgridDocOptions = function(row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
                '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();

        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    };

    $scope.deletegridDocOptions = function(row) {
        var r = confirm("Do You want to Remove?");
        if (r) {
            var folderName = 'NewProductProposalFinalApproval';
            var fileName = row.entity.FileName;
            var id = row.entity.ID;
            var proposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: folderName, FileName: fileName, ID: id, PrNo: proposalNo }
            }).then(function(response) {
                    if (response.data.Message != " ") {
                        toastr.success("Successfully Deleted!");
                        var index = $scope.gridDocOptions.data.indexOf(row.entity);
                        $scope.gridDocOptions.data.splice(index, 1);
                    } else {
                        toastr.warning("No Data Found!");
                    }
                },
                function() {
                    toastr.warning("Error Occurred");
                });
        }
    };

    $scope.UploadDocument = function (folderName, prNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var prNo = $("#" + prNoTxtFldId).val();
        var docName = $("#DocName").val();
        if (docName == null || docName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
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
            if (window.FormData != undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + folderName + '&PrNo=' + prNo + '&DocName=' + docName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (response) {
                        if (response.Message == "done") {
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

    $scope.GetDocinfo = function(trackNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.ProposalNo, FormName: "frmNewProductProposalFinalApproval", TrackNo: trackNo }
        }).then(function(response) {
                if (response.data.length > 0) {
                    $scope.gridDocOptions.data = response.data;
                }
            },
            function() {
                toastr.warning("Error Occurred");
            });
    };
});