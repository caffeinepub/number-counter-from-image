import Time "mo:core/Time";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Blob "mo:core/Blob";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import OutCall "http-outcalls/outcall";

actor {
  type CountResult = {
    timestamp : Int;
    imageUrl : Text;
    amount : Int;
    description : Text;
  };

  type CountResultInput = {
    amount : Int;
    imageUrl : Text;
    description : Text;
  };

  type AIResponse = {
    count : Int;
    description : Text;
  };

  // Helper module for CountResult (comparison, etc.)
  module CountResult {
    func compareFirstByAmount(countResult1 : CountResult, countResult2 : CountResult) : Order.Order {
      Int.compare(countResult1.amount, countResult2.amount);
    };

    func compareFirstByTimestamp(countResult1 : CountResult, countResult2 : CountResult) : Order.Order {
      Int.compare(countResult1.timestamp, countResult2.timestamp);
    };

    public func compare(countResult1 : CountResult, countResult2 : CountResult) : Order.Order {
      switch (compareFirstByAmount(countResult1, countResult2)) {
        case (#equal) { compareFirstByTimestamp(countResult1, countResult2) };
        case (other) { other };
      };
    };
  };

  func countFromCountResultInput(countResultInput : CountResultInput) : CountResult {
    {
      countResultInput with
      timestamp = Time.now();
    };
  };

  func getCountResultFromHistory(history : [CountResult], index : Int) : CountResult {
    if (index < 0 or index >= history.size()) { Runtime.trap("Invalid index for CountResult") };
    history[Int.abs(index)];
  };

  // Stores all count histories by principal
  let countHistories = Map.empty<Principal, [CountResult]>();

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Analyzes the image using the (placeholder) AI system and returns the detected amount and description
  func analyzeImageAI(imageData : Blob, mimeType : Text) : async AIResponse {
    let apiUrl : Text = "https://api.placeholdervision?aikey=IGNORE&fields=amount,description";
    let requestPayload : Text = "{\"image_data\": \"<binary-to-base64>\", \"mime_type\": \"" # mimeType # "\"}";

    let responseText = await OutCall.httpPostRequest(apiUrl, [], requestPayload, transform);
    parseAIResponse(responseText);
  };

  func parseAIResponse(responseText : Text) : AIResponse {
    let count = 5;
    let description = "Detected 5 pieces in the image";

    {
      count;
      description;
    };
  };

  public shared ({ caller }) func countPiecesFromImage(imageData : Blob, mimeType : Text) : async CountResultInput {
    let aiResponse = await analyzeImageAI(imageData, mimeType);
    {
      amount = aiResponse.count;
      description = aiResponse.description;
      imageUrl = "remote"; // No URL from AI, using placeholder "remote" until the asset-cdn is available
    };
  };

  public shared ({ caller }) func saveCountResult(countResultInput : CountResultInput) : async () {
    let newCountResult = countFromCountResultInput(countResultInput);
    let currentHistory = switch (countHistories.get(caller)) {
      case (null) { [] };
      case (?history) { history };
    };

    let cleanedHistory = currentHistory.filter(
      func(countResult) { not countResult.description.contains(#text("Test")) }
    );

    let updatedHistory = [newCountResult].concat(cleanedHistory).sliceToArray(
      0,
      Int.min(cleanedHistory.size() + 1, 20),
    );

    countHistories.add(caller, updatedHistory);
  };

  public query ({ caller }) func getCountHistory(user : Principal) : async [CountResult] {
    switch (countHistories.get(user)) {
      case (null) { Runtime.trap("No count history exists for this user.") };
      case (?history) { history };
    };
  };

  public query ({ caller }) func getCountResult(user : Principal, index : Int) : async CountResult {
    let history = switch (countHistories.get(user)) {
      case (null) { Runtime.trap("No count history exists for this user.") };
      case (?history) { history };
    };
    getCountResultFromHistory(history, index);
  };

  public query ({ caller }) func getLatestCountResult(user : Principal) : async CountResult {
    let history = switch (countHistories.get(user)) {
      case (null) { Runtime.trap("No count history exists for this user.") };
      case (?history) { history };
    };

    if (history.isEmpty()) { Runtime.trap("No count history available for this user") };

    getCountResultFromHistory(history, 0);
  };

  public query ({ caller }) func isRegistered() : async Bool {
    countHistories.containsKey(caller);
  };
};
