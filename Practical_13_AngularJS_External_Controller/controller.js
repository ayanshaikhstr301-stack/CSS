var app = angular.module("myApp", []);

app.controller("myCtrl", function($scope) {
  $scope.message = "This message is coming from an External Controller File.";

  $scope.student = {
    name: "Anand",
    course: "Computer Science",
    marks: 90
  };

  $scope.showDetails = function() {
    $scope.output = "Student: " + $scope.student.name +
                    ", Course: " + $scope.student.course +
                    ", Marks: " + $scope.student.marks;
  };
});
